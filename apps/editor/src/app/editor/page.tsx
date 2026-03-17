'use client';

import React, { useState, useEffect } from 'react';
import { 
  DndContext, 
  DragEndEvent, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragOverlay,
  defaultDropAnimationSideEffects,
  closestCenter
} from '@dnd-kit/core';
import { Sidebar } from '../../components/layout/Sidebar';
import { Canvas } from '../../components/layout/Canvas';
import { PropertiesPanel } from '../../components/layout/PropertiesPanel';
import { useEditorStore } from '../../store/editorStore';
import { api } from '../../lib/api';
import { ExportModal } from '../../components/ui/ExportModal';
import { AssetLibrary } from '../../components/ui/AssetLibrary';
import { templates } from '../../registry/templates';
import { 
  Monitor, 
  Tablet, 
  Smartphone, 
  ArrowLeft, 
  Loader2, 
  Eye, 
  Save, 
  Send, 
  ChevronLeft, 
  ChevronRight,
  Layout,
  LogOut
} from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

export default function EditorPage() {
  const { logout } = useAuth();
  const searchParams = useSearchParams();
  const pageId = searchParams.get('id');
  
  const pageData = useEditorStore((state) => state.pageData);
  const addNode = useEditorStore((state) => state.addNode);
  const setPageData = useEditorStore((state) => state.setPageData);
  const viewport = useEditorStore((state) => state.viewport);
  const setViewport = useEditorStore((state) => state.setViewport);
  
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [propsOpen, setPropsOpen] = useState(true);
  const [isAssetLibraryOpen, setIsAssetLibraryOpen] = useState(false);
  const [assetCallback, setAssetCallback] = useState<((url: string) => void) | null>(null);

  useEffect(() => {
    if (pageId) {
      loadPage(pageId);
    } else {
      setIsLoading(false);
    }
  }, [pageId]);

  // Exponer función global para abrir librería de assets
  useEffect(() => {
    (window as any).openAssetLibrary = (callback: (url: string) => void) => {
      setAssetCallback(() => callback);
      setIsAssetLibraryOpen(true);
    };
  }, []);

  const loadPage = async (id: string) => {
    setIsLoading(true);
    try {
      const data = await api.getPage(id);
      setPageData(data);
    } catch (error) {
      console.error('Error loading page:', error);
      alert('Error al cargar la página');
    } finally {
      setIsLoading(false);
    }
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await api.updatePage(pageData.id, pageData);
      alert('¡Página guardada con éxito!');
    } catch (error) {
      console.error('Error saving page:', error);
      alert('Error al guardar la página.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDragStart = (event: any) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (over) {
      const type = active.data.current?.type;
      const targetNodeId = over.data.current?.nodeId || 'root';

      if (type === 'new-component') {
        const componentType = active.data.current?.componentType;
        if (componentType) {
          addNode(targetNodeId, componentType);
        }
      } else if (type === 'new-template') {
        const templateId = active.data.current?.templateId;
        const template = templates.find(t => t.id === templateId);
        if (template) {
          addTemplate(targetNodeId, template.root);
        }
      }
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-500 font-medium animate-pulse">Iniciando el estudio creativo...</p>
      </div>
    );
  }

  return (
    <DndContext 
      sensors={sensors} 
      collisionDetection={closestCenter} 
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex flex-col h-screen overflow-hidden bg-[#F1F5F9]">
        {/* Modern Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-50 shadow-sm">
          <div className="flex items-center gap-6">
            <Link 
              href="/dashboard"
              className="p-2 hover:bg-slate-50 rounded-xl transition-colors text-slate-400 hover:text-slate-900 group"
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
            </Link>
            
            <div className="h-8 w-px bg-slate-100"></div>
            
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-900 truncate max-w-[200px]">{pageData.title}</span>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Borrador Autoguardado</span>
            </div>
          </div>

          {/* Viewport Controls */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200 shadow-inner">
            {[
              { id: 'desktop', icon: Monitor, label: 'Desktop' },
              { id: 'tablet', icon: Tablet, label: 'Tablet' },
              { id: 'mobile', icon: Smartphone, label: 'Mobile' }
            ].map((v) => (
              <button
                key={v.id}
                onClick={() => setViewport(v.id as any)}
                className={`relative p-2.5 rounded-xl transition-all flex items-center gap-2 ${
                  viewport === v.id 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-slate-400 hover:text-slate-600'
                }`}
                title={v.label}
              >
                <v.icon size={18} />
                {viewport === v.id && (
                  <motion.span 
                    layoutId="viewport-label"
                    className="text-xs font-bold pr-1"
                  >
                    {v.label}
                  </motion.span>
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => window.open(`/preview/${pageData.id}`, '_blank')}
              className="flex items-center gap-2 px-4 py-2 text-slate-600 font-bold text-sm hover:bg-slate-50 rounded-xl transition-colors"
            >
              <Eye size={18} />
              <span>Vista previa</span>
            </button>
            
            <button 
              onClick={handleSave}
              disabled={isSaving}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                isSaving 
                  ? 'bg-slate-100 text-slate-400' 
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm active:scale-95'
              }`}
            >
              {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              <span>{isSaving ? 'Guardando...' : 'Guardar'}</span>
            </button>

            <button 
              onClick={() => setIsExportModalOpen(true)}
              className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95"
            >
              <Send size={18} />
              <span>Publicar</span>
            </button>

            <div className="h-8 w-px bg-slate-100 ml-1"></div>

            <button 
              onClick={logout}
              className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
              title="Cerrar Sesión"
            >
              <LogOut size={20} />
            </button>
          </div>
        </header>

        <main className="flex-1 flex overflow-hidden relative">
          {/* Collapsible Sidebar */}
          <motion.div 
            animate={{ width: sidebarOpen ? 280 : 0 }}
            className="bg-white border-r border-slate-200 overflow-hidden relative z-40"
          >
            <Sidebar />
          </motion.div>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="absolute left-0 top-1/2 -translate-y-1/2 translate-x-[265px] z-50 p-1.5 bg-white border border-slate-200 rounded-full shadow-md text-slate-400 hover:text-slate-900 transition-all"
            style={{ transform: `translateY(-50%) translateX(${sidebarOpen ? '265px' : '5px'})` }}
          >
            {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>

          <div className="flex-1 flex flex-col relative overflow-hidden bg-[#F1F5F9]">
            <Canvas />
          </div>

          {/* Collapsible Properties Panel */}
          <motion.div 
            animate={{ width: propsOpen ? 320 : 0 }}
            className="bg-white border-l border-slate-200 overflow-hidden relative z-40"
          >
            <PropertiesPanel />
          </motion.div>
          <button 
            onClick={() => setPropsOpen(!propsOpen)}
            className="absolute right-0 top-1/2 -translate-y-1/2 -translate-x-[305px] z-50 p-1.5 bg-white border border-slate-200 rounded-full shadow-md text-slate-400 hover:text-slate-900 transition-all"
            style={{ transform: `translateY(-50%) translateX(${propsOpen ? '-305px' : '-5px'})` }}
          >
            {propsOpen ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </main>

        <DragOverlay dropAnimation={{
          sideEffects: defaultDropAnimationSideEffects({
            styles: {
              active: {
                opacity: '0.5',
              },
            },
          }),
        }}>
          {activeId ? (
            <div className="p-4 bg-white border-2 border-blue-500 rounded-2xl shadow-2xl flex items-center gap-3 opacity-90 cursor-grabbing w-64 ring-8 ring-blue-50">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <Layout size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-tighter">Añadiendo</span>
                <span className="text-sm font-bold text-slate-800">Elemento Web</span>
              </div>
            </div>
          ) : null}
        </DragOverlay>

      <ExportModal 
        isOpen={isExportModalOpen} 
        onClose={() => setIsExportModalOpen(false)} 
        pageId={pageData.id}
      />

      <AssetLibrary 
        isOpen={isAssetLibraryOpen}
        onClose={() => {
          setIsAssetLibraryOpen(false);
          setAssetCallback(null);
        }}
        projectId={pageData.projectId}
        onSelect={(url) => {
          if (assetCallback) assetCallback(url);
          setIsAssetLibraryOpen(false);
          setAssetCallback(null);
        }}
      />
    </DndContext>
  );
}
