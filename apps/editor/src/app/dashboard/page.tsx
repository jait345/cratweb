'use client';

import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { PageData } from '@cratweb/schema';
import { Plus, Layout, ExternalLink, Trash2, Edit2, Search, Clock, MoreVertical, Globe, LogOut } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

export default function Dashboard() {
  const { logout, loading: authLoading } = useAuth();
  const [pages, setPages] = useState<PageData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = async () => {
    try {
      const data = await api.getPages();
      setPages(data);
    } catch (error) {
      console.error('Error loading pages:', error);
    } finally {
      setLoading(false);
    }
  };

  const createPage = async () => {
    const title = prompt('Título de la nueva página:');
    if (!title) return;

    try {
      await api.createPage({ title });
      loadPages();
    } catch (error) {
      alert('Error al crear la página');
    }
  };

  const deletePage = async (id: string) => {
    if (!confirm('¿Estás seguro de que quieres eliminar esta página?')) return;
    try {
      await api.deletePage(id);
      loadPages();
    } catch (error) {
      alert('Error al eliminar la página');
    }
  };

  const filteredPages = pages.filter(page => 
    page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    page.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] font-sans">
      {/* Sidebar Navigation (Modern Thin Style) */}
      <div className="fixed left-0 top-0 bottom-0 w-20 bg-white border-r border-slate-200 flex flex-col items-center py-8 gap-8 z-50">
        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200">
          C
        </div>
        <nav className="flex flex-col gap-6">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl cursor-pointer">
            <Layout size={24} />
          </div>
          <div className="p-3 text-slate-400 hover:text-slate-600 rounded-xl cursor-pointer transition-colors">
            <Globe size={24} />
          </div>
          <div className="p-3 text-slate-400 hover:text-slate-600 rounded-xl cursor-pointer transition-colors mt-auto">
            <Clock size={24} />
          </div>
          <div 
            onClick={logout}
            className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl cursor-pointer transition-all"
            title="Cerrar Sesión"
          >
            <LogOut size={24} />
          </div>
        </nav>
      </div>

      <main className="ml-20 p-12">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Proyectos</h1>
              <p className="text-slate-500 mt-2 text-lg">Crea y gestiona tus experiencias digitales con CratWeb.</p>
            </motion.div>

            <motion.div 
              className="flex items-center gap-4 w-full md:w-auto"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative flex-1 md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Buscar proyectos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all shadow-sm"
                />
              </div>
              <button
                onClick={createPage}
                className="flex items-center gap-2 bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95"
              >
                <Plus size={20} />
                <span>Nuevo</span>
              </button>
            </motion.div>
          </header>

          {/* Grid Section */}
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loader"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-32"
              >
                <div className="w-16 h-16 border-4 border-slate-100 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                <p className="text-slate-400 font-medium">Cargando tus proyectos...</p>
              </motion.div>
            ) : filteredPages.length > 0 ? (
              <motion.div 
                key="grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              >
                {filteredPages.map((page) => (
                  <motion.div 
                    key={page.id}
                    variants={itemVariants}
                    whileHover={{ y: -8, transition: { duration: 0.2 } }}
                    className="bg-white rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] transition-all overflow-hidden group flex flex-col h-full"
                  >
                    {/* Card Preview Area */}
                    <div className="aspect-[4/3] bg-slate-50 relative flex items-center justify-center overflow-hidden border-b border-slate-50">
                      <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
                      <Layout size={64} className="text-slate-200 group-hover:text-blue-200 transition-colors duration-500" />
                      
                      <div className="absolute top-4 right-4 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <button className="p-2 bg-white/90 backdrop-blur text-slate-600 rounded-xl hover:text-blue-600 shadow-sm border border-slate-100">
                          <MoreVertical size={18} />
                        </button>
                      </div>

                      <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                        <Link
                          href={`/editor?id=${page.id}`}
                          className="w-full flex items-center justify-center gap-2 bg-white/90 backdrop-blur text-slate-900 py-3 rounded-2xl font-bold hover:bg-blue-600 hover:text-white transition-all shadow-lg shadow-slate-200/50"
                        >
                          <Edit2 size={18} />
                          Abrir Editor
                        </Link>
                      </div>
                    </div>

                    {/* Card Content Area */}
                    <div className="p-8 flex flex-col flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-xl text-slate-800 line-clamp-1">{page.title}</h3>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400 text-sm font-medium mb-6">
                        <Globe size={14} />
                        <span className="truncate">cratweb.io/{page.slug}</span>
                      </div>
                      
                      <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                        <div className="flex -space-x-2">
                          {[1, 2, 3].map(i => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">
                              U
                            </div>
                          ))}
                        </div>
                        <button
                          onClick={() => deletePage(page.id)}
                          className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                          title="Eliminar proyecto"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-32 text-center"
              >
                <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center text-slate-200 mb-8">
                  <Layout size={48} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">No se encontraron proyectos</h3>
                <p className="text-slate-500 max-w-xs mx-auto">Comienza creando tu primera página para verla aquí.</p>
                <button
                  onClick={createPage}
                  className="mt-8 flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-100"
                >
                  <Plus size={20} />
                  Crear Mi Primer Proyecto
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
