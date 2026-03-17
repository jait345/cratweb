import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import { PageNode } from '@cratweb/schema';
import { Trash2, Settings, Palette } from 'lucide-react';

export const PropertiesPanel = () => {
  const selectedNodeId = useEditorStore((state) => state.selectedNodeId);
  const pageData = useEditorStore((state) => state.pageData);
  const updateNodeProps = useEditorStore((state) => state.updateNodeProps);
  const updateNodeStyles = useEditorStore((state) => state.updateNodeStyles);
  const removeNode = useEditorStore((state) => state.removeNode);

  const findNode = (node: PageNode, id: string): PageNode | null => {
    if (node.id === id) return node;
    if (node.children) {
      for (const child of node.children) {
        const found = findNode(child, id);
        if (found) return found;
      }
    }
    return null;
  };

  const selectedNode = selectedNodeId ? findNode(pageData.root, selectedNodeId) : null;

  if (!selectedNode) {
    return (
      <aside className="w-72 bg-gray-50 border-l h-full p-6 overflow-y-auto">
        <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
          <Settings size={48} className="mb-4 opacity-20" />
          <h3 className="font-medium">Sin selección</h3>
          <p className="text-sm mt-1">Selecciona un elemento para editar sus propiedades</p>
        </div>
      </aside>
    );
  }

  const handlePropChange = (key: string, value: any) => {
    updateNodeProps(selectedNode.id, { [key]: value });
  };

  const handleStyleChange = (key: string, value: any) => {
    updateNodeStyles(selectedNode.id, { [key]: value });
  };

  return (
    <aside className="w-72 bg-white border-l h-full flex flex-col overflow-hidden shadow-xl">
      <div className="p-4 border-b flex items-center justify-between bg-gray-50">
        <div className="flex items-center gap-2">
          <Settings size={18} className="text-blue-500" />
          <h2 className="font-bold text-gray-700">{selectedNode.type}</h2>
        </div>
        <button 
          onClick={() => removeNode(selectedNode.id)}
          className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
          title="Eliminar elemento"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Contenido específico del componente */}
        <section>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Contenido</h3>
          <div className="space-y-4">
            {selectedNode.type === 'Button' && (
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-600">Etiqueta</label>
                <input 
                  type="text" 
                  value={selectedNode.props.label || ''} 
                  onChange={(e) => handlePropChange('label', e.target.value)}
                  className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            )}

            {selectedNode.type === 'Text' && (
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-600">Texto</label>
                <textarea 
                  value={selectedNode.props.text || ''} 
                  onChange={(e) => handlePropChange('text', e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                />
              </div>
            )}

            {selectedNode.type === 'HeroSection' && (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-600">Título</label>
                  <input 
                    type="text" 
                    value={selectedNode.props.title || ''} 
                    onChange={(e) => handlePropChange('title', e.target.value)}
                    className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-600">Subtítulo</label>
                  <textarea 
                    value={selectedNode.props.subtitle || ''} 
                    onChange={(e) => handlePropChange('subtitle', e.target.value)}
                    className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </>
            )}
          </div>
        </section>

        {/* Estilos comunes */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Palette size={14} className="text-gray-400" />
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Apariencia</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-600">Fondo</label>
              <input 
                type="color" 
                value={selectedNode.styles.backgroundColor || '#ffffff'} 
                onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                className="w-full h-8 rounded-md cursor-pointer"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-600">Texto</label>
              <input 
                type="color" 
                value={selectedNode.styles.color || '#000000'} 
                onChange={(e) => handleStyleChange('color', e.target.value)}
                className="w-full h-8 rounded-md cursor-pointer"
              />
            </div>
          </div>
        </section>
      </div>
    </aside>
  );
};
