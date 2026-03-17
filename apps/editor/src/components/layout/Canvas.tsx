import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { useEditorStore } from '../../store/editorStore';
import { ComponentRenderer } from '../editor/ComponentRenderer';

export const Canvas = () => {
  const pageData = useEditorStore((state) => state.pageData);
  const viewport = useEditorStore((state) => state.viewport);
  
  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas-root',
    data: {
      type: 'canvas',
      nodeId: 'root'
    }
  });

  const viewportWidth = {
    desktop: 'max-w-5xl',
    tablet: 'max-w-2xl',
    mobile: 'max-w-sm'
  }[viewport];

  return (
    <section className="flex-1 bg-gray-100 p-8 overflow-y-auto transition-all duration-300">
      {/* Inyección de CSS Personalizado */}
      {pageData.customCSS && (
        <style dangerouslySetInnerHTML={{ __html: pageData.customCSS }} />
      )}
      
      <div 
        ref={setNodeRef}
        className={`bg-white min-h-[1000px] shadow-2xl rounded-lg mx-auto w-full ${viewportWidth} overflow-hidden transition-all duration-300 relative ${
          isOver ? 'ring-4 ring-blue-400 ring-inset ring-opacity-50 scale-[0.99]' : ''
        }`}
      >
        <ComponentRenderer node={pageData.root} />
        
        {pageData.root.children?.length === 0 && !isOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
            </div>
            <p className="text-gray-400 font-medium">Arrastra componentes aquí para comenzar...</p>
            <p className="text-gray-300 text-sm mt-2">Personaliza tu sitio web en minutos</p>
          </div>
        )}
        
        {isOver && pageData.root.children?.length === 0 && (
          <div className="absolute inset-0 bg-blue-50 bg-opacity-30 flex items-center justify-center pointer-events-none">
            <p className="text-blue-600 font-bold text-lg animate-pulse">¡Suéltalo aquí!</p>
          </div>
        )}
      </div>
    </section>
  );
};
