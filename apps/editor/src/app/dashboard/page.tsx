'use client';

import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { PageData } from '@cratweb/schema';
import { Plus, Layout, ExternalLink, Trash2, Edit2 } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const [pages, setPages] = useState<PageData[]>([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mis Proyectos</h1>
            <p className="text-gray-500 mt-1">Gestiona tus sitios web y páginas</p>
          </div>
          <button
            onClick={createPage}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
          >
            <Plus size={20} />
            Nueva Página
          </button>
        </header>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pages.map((page) => (
              <div 
                key={page.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all overflow-hidden group"
              >
                <div className="h-40 bg-gray-100 flex items-center justify-center border-b border-gray-50 relative">
                  <Layout size={48} className="text-gray-300 group-hover:scale-110 transition-transform" />
                  <div className="absolute inset-0 bg-blue-600 bg-opacity-0 group-hover:bg-opacity-5 transition-all"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-gray-800 mb-1">{page.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 flex items-center gap-1">
                    <ExternalLink size={12} />
                    /{page.slug}
                  </p>
                  
                  <div className="flex gap-2">
                    <Link
                      href={`/editor?id=${page.id}`}
                      className="flex-1 flex items-center justify-center gap-2 bg-gray-50 text-gray-700 py-2 rounded-lg font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      <Edit2 size={16} />
                      Editar
                    </Link>
                    <button
                      onClick={() => deletePage(page.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {pages.length === 0 && (
              <div className="col-span-full py-20 flex flex-col items-center text-center bg-white rounded-3xl border-2 border-dashed border-gray-100">
                <Layout size={64} className="text-gray-100 mb-4" />
                <h3 className="text-xl font-bold text-gray-400">No hay páginas todavía</h3>
                <p className="text-gray-300 mt-1 max-w-xs">Comienza creando tu primera página web con el constructor visual</p>
                <button
                  onClick={createPage}
                  className="mt-6 text-blue-600 font-bold hover:underline"
                >
                  Crear mi primera página →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
