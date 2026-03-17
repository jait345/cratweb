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
import { Monitor, Tablet, Smartphone, ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function EditorPage() {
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

  useEffect(() => {
    if (pageId) {
      loadPage(pageId);
    } else {
      setIsLoading(false);
    }
  }, [pageId]);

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
      const componentType = active.data.current?.componentType;
      const targetNodeId = over.data.current?.nodeId;

      if (componentType) {
        if (over.id === 'canvas-root') {
          addNode('root', componentType);
        } else if (targetNodeId) {
          addNode(targetNodeId, componentType);
        }
      }
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
        <Loader2 size={48} className="text-blue-600 animate-spin" />
        <p className="text-gray-500 font-medium animate-pulse">Cargando el editor...</p>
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
      <main className="flex h-screen w-screen overflow-hidden bg-white">
        <Sidebar />

        <div className="flex-1 flex flex-col relative overflow-hidden">
          <header className="h-14 border-b bg-white flex items-center px-6 justify-between shadow-sm z-10">
            <div className="flex items-center gap-4">
              <Link 
                href="/dashboard"
                className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
                title="Volver al Dashboard"
              >
                <ArrowLeft size={20} />
              </Link>
              <div className="h-6 w-px bg-gray-200"></div>
              <div className="font-bold text-gray-800 text-lg">
                {pageData.title} <span className="text-gray-400 font-normal ml-2">| Editor</span>
              </div>
            </div>

            <div className="flex items-center bg-gray-100 p-1 rounded-lg gap-1 shadow-inner">
              <button 
                onClick={() => setViewport('desktop')}
                className={`p-1.5 rounded-md transition-all ${viewport === 'desktop' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                title="Vista de Escritorio"
              >
                <Monitor size={18} />
              </button>
              <button 
                onClick={() => setViewport('tablet')}
                className={`p-1.5 rounded-md transition-all ${viewport === 'tablet' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                title="Vista de Tablet"
              >
                <Tablet size={18} />
              </button>
              <button 
                onClick={() => setViewport('mobile')}
                className={`p-1.5 rounded-md transition-all ${viewport === 'mobile' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                title="Vista de Móvil"
              >
                <Smartphone size={18} />
              </button>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className="px-4 py-2 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition disabled:opacity-50 flex items-center gap-2"
              >
                {isSaving ? 'Guardando...' : 'Guardar'}
              </button>
              <button 
                onClick={() => setIsExportModalOpen(true)}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition flex items-center gap-2 shadow-md shadow-blue-100"
              >
                Exportar Código
              </button>
            </div>
          </header>

          <Canvas />
        </div>

        <PropertiesPanel />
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
          <div className="p-4 bg-white border-2 border-blue-500 rounded-xl shadow-2xl flex items-center gap-3 opacity-90 cursor-grabbing w-64 ring-4 ring-blue-50">
            <div className="w-5 h-5 bg-blue-500 rounded-md" />
            <span className="text-sm font-bold text-gray-700">Añadiendo componente...</span>
          </div>
        ) : null}
      </DragOverlay>

      <ExportModal 
        isOpen={isExportModalOpen} 
        onClose={() => setIsExportModalOpen(false)} 
        pageId={pageData.id}
      />
    </DndContext>
  );
}
