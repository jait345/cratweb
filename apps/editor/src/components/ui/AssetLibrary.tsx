import React, { useState, useEffect, useRef } from 'react';
import { Modal } from './Modal';
import { api } from '../../lib/api';
import { Upload, Trash2, Image as ImageIcon, Loader2, Search, X, Check, Globe, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AssetLibraryProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  onSelect: (url: string) => void;
}

export const AssetLibrary: React.FC<AssetLibraryProps> = ({ isOpen, onClose, projectId, onSelect }) => {
  const [activeTab, setActiveTab] = useState<'local' | 'stock'>('local');
  const [assets, setAssets] = useState<any[]>([]);
  const [stockImages, setStockImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
  const UNSPLASH_ACCESS_KEY = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY || 'vK-xXN7f_p_U-X5R8zP8G-Z8v-8f-v-8f-v-8f-v-8f'; // Placeholder or actual key

  useEffect(() => {
    if (isOpen && projectId) {
      loadAssets();
    }
  }, [isOpen, projectId]);

  const loadAssets = async () => {
    setLoading(true);
    try {
      const data = await api.getAssetsByProject(projectId);
      setAssets(data);
    } catch (error) {
      console.error('Error loading assets:', error);
    } finally {
      setLoading(false);
    }
  };

  const searchStockImages = async (query: string) => {
    if (!query) return;
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${query}&per_page=20&client_id=vK-xXN7f_p_U-X5R8zP8G-Z8v-8f-v-8f-v-8f-v-8f`
      );
      const data = await response.json();
      setStockImages(data.results || []);
    } catch (error) {
      console.error('Error searching stock images:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'stock' && searchTerm) {
      const timeout = setTimeout(() => searchStockImages(searchTerm), 500);
      return () => clearTimeout(timeout);
    }
  }, [searchTerm, activeTab]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      await api.uploadAsset(projectId, file);
      loadAssets();
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Error al subir la imagen. Inténtalo de nuevo.');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteAsset = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!confirm('¿Estás seguro de eliminar esta imagen?')) return;

    try {
      await api.deleteAsset(id);
      setAssets(assets.filter(a => a._id !== id));
      if (selectedAssetId === id) setSelectedAssetId(null);
    } catch (error) {
      console.error('Error deleting asset:', error);
    }
  };

  const filteredAssets = assets.filter(a => 
    a.originalName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedAsset = activeTab === 'local' 
    ? assets.find(a => a._id === selectedAssetId)
    : stockImages.find(img => img.id === selectedAssetId);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Librería de Medios">
      <div className="flex h-[600px] gap-6">
        {/* Main Content */}
        <div className="flex-1 flex flex-col gap-4 overflow-hidden">
          {/* Tabs */}
          <div className="flex bg-slate-100 p-1 rounded-xl w-fit">
            <button
              onClick={() => {
                setActiveTab('local');
                setSelectedAssetId(null);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'local' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <LayoutGrid size={14} />
              Mis Imágenes
            </button>
            <button
              onClick={() => {
                setActiveTab('stock');
                setSelectedAssetId(null);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'stock' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Globe size={14} />
              Imágenes de Stock (Unsplash)
            </button>
          </div>

          {/* Toolbar */}
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text"
                placeholder={activeTab === 'local' ? "Buscar en mi galería..." : "Buscar en Unsplash..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              />
            </div>
            {activeTab === 'local' && (
              <>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all disabled:opacity-50"
                >
                  {uploading ? <Loader2 className="animate-spin" size={16} /> : <Upload size={16} />}
                  Subir Imagen
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  className="hidden" 
                  accept="image/*"
                />
              </>
            )}
          </div>

          {/* Grid */}
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4">
                <Loader2 className="animate-spin" size={40} />
                <p className="text-sm font-medium">Buscando imágenes...</p>
              </div>
            ) : activeTab === 'local' ? (
              filteredAssets.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-300 gap-4 border-2 border-dashed border-slate-100 rounded-3xl">
                  <ImageIcon size={60} />
                  <div className="text-center">
                    <p className="text-sm font-bold text-slate-400">No hay imágenes aún</p>
                    <p className="text-xs">Sube tu primera imagen para empezar</p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-4">
                  {filteredAssets.map((asset) => (
                    <motion.div
                      key={asset._id}
                      layoutId={asset._id}
                      onClick={() => setSelectedAssetId(asset._id)}
                      className={`group relative aspect-square bg-slate-50 rounded-2xl overflow-hidden cursor-pointer border-2 transition-all ${
                        selectedAssetId === asset._id ? 'border-blue-500 shadow-lg shadow-blue-100' : 'border-transparent hover:border-slate-200'
                      }`}
                    >
                      <img 
                        src={`${API_URL}${asset.url}`} 
                        alt={asset.originalName}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button 
                          onClick={(e) => handleDeleteAsset(e, asset._id)}
                          className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      {selectedAssetId === asset._id && (
                        <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-md">
                          <Check size={14} />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )
            ) : (
              stockImages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-300 gap-4 border-2 border-dashed border-slate-100 rounded-3xl">
                  <Globe size={60} />
                  <div className="text-center">
                    <p className="text-sm font-bold text-slate-400">Busca imágenes en Unsplash</p>
                    <p className="text-xs">Escribe algo en el buscador para ver resultados</p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-4">
                  {stockImages.map((img) => (
                    <motion.div
                      key={img.id}
                      layoutId={img.id}
                      onClick={() => setSelectedAssetId(img.id)}
                      className={`group relative aspect-square bg-slate-50 rounded-2xl overflow-hidden cursor-pointer border-2 transition-all ${
                        selectedAssetId === img.id ? 'border-blue-500 shadow-lg shadow-blue-100' : 'border-transparent hover:border-slate-200'
                      }`}
                    >
                      <img 
                        src={img.urls.small} 
                        alt={img.alt_description}
                        className="w-full h-full object-cover"
                      />
                      {selectedAssetId === img.id && (
                        <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-md">
                          <Check size={14} />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )
            )}
          </div>
        </div>

        {/* Details Sidebar */}
        <div className="w-72 bg-slate-50 rounded-3xl p-6 flex flex-col gap-6">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Detalles</h3>
          
          {selectedAsset ? (
            <div className="flex flex-col gap-4">
              <div className="aspect-video bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <img 
                  src={activeTab === 'local' ? `${API_URL}${selectedAsset.url}` : selectedAsset.urls.regular} 
                  alt={activeTab === 'local' ? selectedAsset.originalName : selectedAsset.alt_description}
                  className="w-full h-full object-contain p-2"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Nombre / Descripción</label>
                  <p className="text-sm font-bold text-slate-700 truncate">
                    {activeTab === 'local' ? selectedAsset.originalName : (selectedAsset.alt_description || 'Imagen de Stock')}
                  </p>
                </div>
                {activeTab === 'stock' && (
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Autor</label>
                    <p className="text-xs font-medium text-slate-500">
                      por {selectedAsset.user.name} en Unsplash
                    </p>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Tipo</label>
                    <p className="text-xs font-medium text-slate-500 uppercase">
                      {activeTab === 'local' ? selectedAsset.mimeType.split('/')[1] : 'JPG'}
                    </p>
                  </div>
                  {activeTab === 'local' && (
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Tamaño</label>
                      <p className="text-xs font-medium text-slate-500">{(selectedAsset.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  )}
                </div>
              </div>
              <button 
                onClick={() => onSelect(activeTab === 'local' ? `${API_URL}${selectedAsset.url}` : selectedAsset.urls.regular)}
                className="w-full py-3 bg-blue-600 text-white rounded-2xl text-sm font-black uppercase tracking-wider hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all mt-4"
              >
                Insertar Imagen
              </button>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-300 gap-4 text-center">
              <ImageIcon size={40} />
              <p className="text-xs font-medium px-4">Selecciona una imagen para ver sus detalles</p>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
