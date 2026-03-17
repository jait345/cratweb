'use client';

import { 
  DndContext, 
  DragEndEvent, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragOverlay,
  defaultDropAnimationSideEffects
} from '@dnd-kit/core';
import { Sidebar } from '../components/layout/Sidebar';
import { Canvas } from '../components/layout/Canvas';
import { PropertiesPanel } from '../components/layout/PropertiesPanel';
import { useEditorStore } from '../store/editorStore';
import { useState } from 'react';
import { api } from '../lib/api';

export default function EditorPage() {
  const pageData = useEditorStore((state) => state.pageData);
  const addNode = useEditorStore((state) => state.addNode);
  const setPageData = useEditorStore((state) => state.setPageData);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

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
      // If it fails, try to create it (if it doesn't exist)
      try {
        const newPage = await api.createPage(pageData);
        setPageData(newPage);
        alert('¡Página creada y guardada con éxito!');
      } catch (createError) {
        alert('Error al guardar la página.');
      }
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

    if (over && over.id === 'canvas-root') {
      const componentType = active.data.current?.componentType;
      if (componentType) {
        addNode('root', componentType);
      }
    }
  };

  return (
    <DndContext 
      sensors={sensors} 
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <main className="flex h-screen w-screen overflow-hidden bg-white">
        <Sidebar />

        <div className="flex-1 flex flex-col relative overflow-hidden">
          <header className="h-12 border-b bg-white flex items-center px-4 justify-between">
            <div className="font-bold text-blue-600">CratWeb <span className="text-gray-400 font-normal">| Editor</span></div>
            <div className="flex gap-2">
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition disabled:opacity-50"
              >
                {isSaving ? 'Guardando...' : 'Guardar'}
              </button>
              <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition">
                Exportar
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
          <div className="p-3 bg-white border-2 border-blue-500 rounded shadow-lg flex items-center gap-2 opacity-80 cursor-grabbing">
            <div className="w-4 h-4 bg-blue-500 rounded-sm" />
            <span className="text-sm font-medium">Arrastrando componente...</span>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
