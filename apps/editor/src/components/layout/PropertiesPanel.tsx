import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import { PageNode } from '@cratweb/schema';
import { Trash2, Settings, Palette, Monitor, Tablet, Smartphone } from 'lucide-react';

export const PropertiesPanel = () => {
  const selectedNodeId = useEditorStore((state) => state.selectedNodeId);
  const pageData = useEditorStore((state) => state.pageData);
  const viewport = useEditorStore((state) => state.viewport);
  const setViewport = useEditorStore((state) => state.setViewport);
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
    if (viewport === 'desktop') {
      updateNodeStyles(selectedNode.id, { [key]: value });
    } else {
      const responsiveStyles = selectedNode.styles.responsive || {};
      const currentViewportStyles = responsiveStyles[viewport as 'tablet' | 'mobile'] || {};
      
      updateNodeStyles(selectedNode.id, {
        responsive: {
          ...responsiveStyles,
          [viewport]: {
            ...currentViewportStyles,
            [key]: value
          }
        }
      });
    }
  };

  const getStyleValue = (key: string, defaultValue: string = '') => {
    if (viewport === 'desktop') {
      return selectedNode.styles[key as keyof typeof selectedNode.styles] || defaultValue;
    }
    const responsiveStyles = selectedNode.styles.responsive || {};
    const viewportStyles = responsiveStyles[viewport as 'tablet' | 'mobile'] || {};
    return viewportStyles[key as keyof typeof viewportStyles] || selectedNode.styles[key as keyof typeof selectedNode.styles] || defaultValue;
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
              <>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-600">Etiqueta</label>
                  <input 
                    type="text" 
                    value={selectedNode.props.label || ''} 
                    onChange={(e) => handlePropChange('label', e.target.value)}
                    className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-600">Variante</label>
                  <select 
                    value={selectedNode.props.variant || 'primary'} 
                    onChange={(e) => handlePropChange('variant', e.target.value)}
                    className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  >
                    <option value="primary">Primario</option>
                    <option value="secondary">Secundario</option>
                    <option value="outline">Esquema (Outline)</option>
                  </select>
                </div>
              </>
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
                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-600">Texto CTA</label>
                  <input 
                    type="text" 
                    value={selectedNode.props.ctaText || ''} 
                    onChange={(e) => handlePropChange('ctaText', e.target.value)}
                    className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-600">Enlace CTA</label>
                  <input 
                    type="text" 
                    value={selectedNode.props.ctaLink || ''} 
                    onChange={(e) => handlePropChange('ctaLink', e.target.value)}
                    className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </>
            )}

            {selectedNode.type === 'Image' && (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-600">URL Imagen</label>
                  <input 
                    type="text" 
                    value={selectedNode.props.src || ''} 
                    onChange={(e) => handlePropChange('src', e.target.value)}
                    className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-600">Alt</label>
                  <input 
                    type="text" 
                    value={selectedNode.props.alt || ''} 
                    onChange={(e) => handlePropChange('alt', e.target.value)}
                    className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </>
            )}

            {selectedNode.type === 'Navbar' && (
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-600">Marca / Logo</label>
                <input 
                  type="text" 
                  value={selectedNode.props.brand || ''} 
                  onChange={(e) => handlePropChange('brand', e.target.value)}
                  className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            )}

            {selectedNode.type === 'Footer' && (
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-600">Copyright</label>
                <input 
                  type="text" 
                  value={selectedNode.props.copyright || ''} 
                  onChange={(e) => handlePropChange('copyright', e.target.value)}
                  className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            )}
          </div>
        </section>

        {/* Estilos comunes */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Palette size={14} className="text-gray-400" />
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Apariencia</h3>
            </div>
            <div className="flex bg-gray-100 rounded-md p-0.5 scale-90">
              <button 
                onClick={() => setViewport('desktop')}
                className={`p-1 rounded ${viewport === 'desktop' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400'}`}
                title="Escritorio"
              >
                <Monitor size={12} />
              </button>
              <button 
                onClick={() => setViewport('tablet')}
                className={`p-1 rounded ${viewport === 'tablet' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400'}`}
                title="Tablet"
              >
                <Tablet size={12} />
              </button>
              <button 
                onClick={() => setViewport('mobile')}
                className={`p-1 rounded ${viewport === 'mobile' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400'}`}
                title="Móvil"
              >
                <Smartphone size={12} />
              </button>
            </div>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-600">Fondo</label>
                <input 
                  type="color" 
                  value={getStyleValue('backgroundColor', '#ffffff')} 
                  onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                  className="w-full h-8 rounded-md cursor-pointer"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-600">Texto</label>
                <input 
                  type="color" 
                  value={getStyleValue('color', '#000000')} 
                  onChange={(e) => handleStyleChange('color', e.target.value)}
                  className="w-full h-8 rounded-md cursor-pointer"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-600 flex justify-between">
                Padding
                <span className="text-[10px] text-blue-500 font-bold uppercase">{viewport}</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400">Arriba</span>
                  <input 
                    type="text" 
                    value={getStyleValue('padding')?.top || ''} 
                    onChange={(e) => {
                      const currentPadding = getStyleValue('padding') || {};
                      handleStyleChange('padding', { ...currentPadding, top: e.target.value });
                    }}
                    className="w-full px-2 py-1 border rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                    placeholder="20px"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400">Abajo</span>
                  <input 
                    type="text" 
                    value={getStyleValue('padding')?.bottom || ''} 
                    onChange={(e) => {
                      const currentPadding = getStyleValue('padding') || {};
                      handleStyleChange('padding', { ...currentPadding, bottom: e.target.value });
                    }}
                    className="w-full px-2 py-1 border rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                    placeholder="20px"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400">Izquierda</span>
                  <input 
                    type="text" 
                    value={getStyleValue('padding')?.left || ''} 
                    onChange={(e) => {
                      const currentPadding = getStyleValue('padding') || {};
                      handleStyleChange('padding', { ...currentPadding, left: e.target.value });
                    }}
                    className="w-full px-2 py-1 border rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                    placeholder="20px"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400">Derecha</span>
                  <input 
                    type="text" 
                    value={getStyleValue('padding')?.right || ''} 
                    onChange={(e) => {
                      const currentPadding = getStyleValue('padding') || {};
                      handleStyleChange('padding', { ...currentPadding, right: e.target.value });
                    }}
                    className="w-full px-2 py-1 border rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                    placeholder="20px"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-600 flex justify-between">
                Margin
                <span className="text-[10px] text-blue-500 font-bold uppercase">{viewport}</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400">Arriba</span>
                  <input 
                    type="text" 
                    value={getStyleValue('margin')?.top || ''} 
                    onChange={(e) => {
                      const currentMargin = getStyleValue('margin') || {};
                      handleStyleChange('margin', { ...currentMargin, top: e.target.value });
                    }}
                    className="w-full px-2 py-1 border rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                    placeholder="0px"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400">Abajo</span>
                  <input 
                    type="text" 
                    value={getStyleValue('margin')?.bottom || ''} 
                    onChange={(e) => {
                      const currentMargin = getStyleValue('margin') || {};
                      handleStyleChange('margin', { ...currentMargin, bottom: e.target.value });
                    }}
                    className="w-full px-2 py-1 border rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                    placeholder="0px"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-600 flex justify-between">
                Tipografía
                <span className="text-[10px] text-blue-500 font-bold uppercase">{viewport}</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400">Tamaño (px)</span>
                  <input 
                    type="text" 
                    value={getStyleValue('fontSize') || ''} 
                    onChange={(e) => handleStyleChange('fontSize', e.target.value)}
                    className="w-full px-2 py-1 border rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                    placeholder="16px"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400">Grosor</span>
                  <select 
                    value={getStyleValue('fontWeight') || '400'} 
                    onChange={(e) => handleStyleChange('fontWeight', e.target.value)}
                    className="w-full px-2 py-1 border rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none bg-white"
                  >
                    <option value="300">Ligero</option>
                    <option value="400">Normal</option>
                    <option value="600">Semibold</option>
                    <option value="700">Negrita</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <label className="text-xs font-medium text-gray-600 flex justify-between">
                Borde
                <span className="text-[10px] text-blue-500 font-bold uppercase">{viewport}</span>
              </label>
              <div className="space-y-1">
                <span className="text-[10px] text-gray-400">Redondeado (px)</span>
                <input 
                  type="text" 
                  value={getStyleValue('borderRadius') || ''} 
                  onChange={(e) => handleStyleChange('borderRadius', e.target.value)}
                  className="w-full px-2 py-1 border rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                  placeholder="4px"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </aside>
  );
};
