import React, { useState } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { PageNode } from '@cratweb/schema';
import { Trash2, Settings, Palette, Monitor, Tablet, Smartphone, Type, Layout, Box, Sliders, ChevronDown, Code, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const PropertiesPanel = () => {
  const selectedNodeId = useEditorStore((state) => state.selectedNodeId);
  const pageData = useEditorStore((state) => state.pageData);
  const viewport = useEditorStore((state) => state.viewport);
  const updateNodeProps = useEditorStore((state) => state.updateNodeProps);
  const updateNodeStyles = useEditorStore((state) => state.updateNodeStyles);
  const removeNode = useEditorStore((state) => state.removeNode);
  const updateCustomCSS = useEditorStore((state) => state.updateCustomCSS);

  const [activeTab, setActiveTab] = useState<'content' | 'design' | 'advanced' | 'css'>('content');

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
      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-white">
        <div className="w-20 h-20 bg-slate-50 rounded-[2.5rem] flex items-center justify-center text-slate-200 mb-6">
          <Settings size={40} />
        </div>
        <h3 className="text-lg font-bold text-slate-800 mb-2">Sin selección</h3>
        <p className="text-sm text-slate-400 max-w-[200px] leading-relaxed">Selecciona cualquier elemento en el lienzo para ajustar sus propiedades.</p>
      </div>
    );
  }

  const handlePropChange = (key: string, value: any) => {
    updateNodeProps(selectedNode.id, { [key]: value });
  };

  const handleStyleChange = (key: string, value: any) => {
    // If it's a responsive style, we update based on current viewport
    if (viewport !== 'desktop') {
      const responsive = { ...(selectedNode.styles.responsive || {}) };
      responsive[viewport] = { 
        ...(responsive[viewport] || {}),
        [key]: value 
      };
      updateNodeStyles(selectedNode.id, { responsive });
    } else {
      updateNodeStyles(selectedNode.id, { [key]: value });
    }
  };

  const getStyleValue = (key: string) => {
    if (viewport !== 'desktop' && selectedNode.styles.responsive?.[viewport]?.[key] !== undefined) {
      return selectedNode.styles.responsive[viewport][key];
    }
    return (selectedNode.styles as any)[key];
  };

  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden">
      {/* Panel Header */}
      <div className="px-6 py-6 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
              <Box size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Componente</span>
              <span className="text-sm font-black text-slate-900">{selectedNode.type}</span>
            </div>
          </div>
          <button 
            onClick={() => removeNode(selectedNode.id)}
            className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
            title="Eliminar elemento"
          >
            <Trash2 size={18} />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          {[
            { id: 'content', icon: Type, label: 'Prop' },
            { id: 'design', icon: Palette, label: 'Style' },
            { id: 'advanced', icon: Sliders, label: 'Adv' },
            { id: 'css', icon: Code, label: 'CSS' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all ${
                activeTab === tab.id 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <tab.icon size={13} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
        <AnimatePresence mode="wait">
          {activeTab === 'content' && (
            <motion.div
              key="content"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              {selectedNode.type === 'Button' && (
                <>
                  <InputGroup label="Etiqueta" value={selectedNode.props.label} onChange={(v) => handlePropChange('label', v)} />
                  <SelectGroup 
                    label="Variante" 
                    value={selectedNode.props.variant || 'primary'} 
                    options={[
                      { label: 'Primario', value: 'primary' },
                      { label: 'Secundario', value: 'secondary' },
                      { label: 'Esquema', value: 'outline' }
                    ]}
                    onChange={(v) => handlePropChange('variant', v)} 
                  />
                </>
              )}
              {selectedNode.type === 'Text' && (
                <TextAreaGroup label="Texto" value={selectedNode.props.text} onChange={(v) => handlePropChange('text', v)} />
              )}
              {selectedNode.type === 'HeroSection' && (
                <>
                  <InputGroup label="Título" value={selectedNode.props.title} onChange={(v) => handlePropChange('title', v)} />
                  <TextAreaGroup label="Subtítulo" value={selectedNode.props.subtitle} onChange={(v) => handlePropChange('subtitle', v)} />
                  <div className="grid grid-cols-2 gap-4">
                    <InputGroup label="Texto CTA" value={selectedNode.props.ctaText} onChange={(v) => handlePropChange('ctaText', v)} />
                    <InputGroup label="Enlace CTA" value={selectedNode.props.ctaLink} onChange={(v) => handlePropChange('ctaLink', v)} />
                  </div>
                </>
              )}
              {selectedNode.type === 'Image' && (
                <>
                  <ImagePickerGroup 
                    label="Imagen" 
                    value={selectedNode.props.src} 
                    onChange={(v) => handlePropChange('src', v)} 
                  />
                  <InputGroup label="Texto Alternativo" value={selectedNode.props.alt} onChange={(v) => handlePropChange('alt', v)} />
                </>
              )}
            </motion.div>
          )}

          {activeTab === 'design' && (
            <motion.div
              key="design"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-8"
            >
              {/* Color Section */}
              <section className="space-y-4">
                <SectionHeader icon={Palette} title="Colores" />
                <div className="grid grid-cols-2 gap-4">
                  <ColorGroup label="Fondo" value={getStyleValue('backgroundColor') || '#ffffff'} onChange={(v) => handleStyleChange('backgroundColor', v)} />
                  <ColorGroup label="Texto" value={getStyleValue('color') || '#000000'} onChange={(v) => handleStyleChange('color', v)} />
                </div>
              </section>

              {/* Typography Section */}
              <section className="space-y-4">
                <SectionHeader icon={Type} title="Tipografía" />
                <div className="grid grid-cols-2 gap-4">
                  <InputGroup label="Tamaño (px)" value={getStyleValue('fontSize')} onChange={(v) => handleStyleChange('fontSize', v)} placeholder="16px" />
                  <SelectGroup 
                    label="Grosor" 
                    value={getStyleValue('fontWeight') || '400'} 
                    options={[
                      { label: 'Fino', value: '300' },
                      { label: 'Regular', value: '400' },
                      { label: 'Semibold', value: '600' },
                      { label: 'Negrita', value: '700' }
                    ]}
                    onChange={(v) => handleStyleChange('fontWeight', v)} 
                  />
                </div>
              </section>

              {/* Spacing Section */}
              <section className="space-y-4">
                <SectionHeader icon={Layout} title="Espaciado" viewport={viewport} />
                <div className="grid grid-cols-2 gap-4">
                  <InputGroup label="Padding T" value={selectedNode.styles.padding?.top} onChange={(v) => handleStyleChange('padding', { ...selectedNode.styles.padding, top: v })} placeholder="0px" />
                  <InputGroup label="Padding B" value={selectedNode.styles.padding?.bottom} onChange={(v) => handleStyleChange('padding', { ...selectedNode.styles.padding, bottom: v })} placeholder="0px" />
                  <InputGroup label="Padding L" value={selectedNode.styles.padding?.left} onChange={(v) => handleStyleChange('padding', { ...selectedNode.styles.padding, left: v })} placeholder="0px" />
                  <InputGroup label="Padding R" value={selectedNode.styles.padding?.right} onChange={(v) => handleStyleChange('padding', { ...selectedNode.styles.padding, right: v })} placeholder="0px" />
                </div>
              </section>

              {/* Borders Section */}
              <section className="space-y-4">
                <SectionHeader icon={Box} title="Bordes" />
                <InputGroup label="Redondeado (px)" value={getStyleValue('borderRadius')} onChange={(v) => handleStyleChange('borderRadius', v)} placeholder="4px" />
              </section>
            </motion.div>
          )}

          {activeTab === 'advanced' && (
            <motion.div
              key="advanced"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                <p className="text-xs text-slate-500 leading-relaxed italic">Las opciones avanzadas permiten configuraciones de ID personalizados, clases de Tailwind adicionales y animaciones de entrada.</p>
              </div>
              <InputGroup label="ID Personalizado" value={selectedNode.id} onChange={() => {}} />
              <InputGroup label="Clases CSS" value="" onChange={() => {}} placeholder="mt-10 hidden md:block" />
            </motion.div>
          )}

          {activeTab === 'css' && (
            <motion.div
              key="css"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <Code size={14} className="text-blue-500" />
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">CSS Global</h3>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed mb-4">
                Añade reglas CSS globales para la página. Puedes usar los IDs de los nodos (ej: <span className="text-blue-500 font-mono">#node-id</span>).
              </p>
              <textarea
                value={pageData.customCSS || ''}
                onChange={(e) => updateCustomCSS(e.target.value)}
                placeholder="/* Tu CSS aquí */\n.mi-clase {\n  color: red;\n}"
                className="w-full h-[300px] px-4 py-3 bg-slate-900 text-blue-300 font-mono text-xs border border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// Helper Components
const SectionHeader = ({ icon: Icon, title, viewport }: any) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2">
      <div className="w-6 h-6 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400">
        <Icon size={14} />
      </div>
      <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</h3>
    </div>
    {viewport && (
      <span className="text-[8px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full uppercase">{viewport}</span>
    )}
  </div>
);

const InputGroup = ({ label, value, onChange, placeholder }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight ml-1">{label}</label>
    <input 
      type="text" 
      value={value || ''} 
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all placeholder:text-slate-300 font-medium"
    />
  </div>
);

const TextAreaGroup = ({ label, value, onChange }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight ml-1">{label}</label>
    <textarea 
      value={value || ''} 
      onChange={(e) => onChange(e.target.value)}
      rows={3}
      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none font-medium"
    />
  </div>
);

const SelectGroup = ({ label, value, options, onChange }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight ml-1">{label}</label>
    <div className="relative">
      <select 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all appearance-none font-medium pr-10"
      >
        {options.map((opt: any) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
    </div>
  </div>
);

const ColorGroup = ({ label, value, onChange }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight ml-1">{label}</label>
    <div className="flex gap-2 p-1.5 bg-slate-50 border border-slate-100 rounded-xl items-center">
      <input 
        type="color" 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="w-8 h-8 rounded-lg border-0 p-0 cursor-pointer overflow-hidden"
      />
      <span className="text-xs font-mono text-slate-500 uppercase flex-1 text-center">{value}</span>
    </div>
  </div>
);

const ImagePickerGroup = ({ label, value, onChange }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight ml-1">{label}</label>
    <div className="flex flex-col gap-2">
      {value && (
        <div className="relative aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-50 group">
          <img src={value} alt="Preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button 
              onClick={() => (window as any).openAssetLibrary(onChange)}
              className="p-2 bg-white/20 backdrop-blur-md text-white rounded-lg hover:bg-white/30 transition-colors"
            >
              <ImageIcon size={16} />
            </button>
            <button 
              onClick={() => onChange('')}
              className="p-2 bg-red-500/80 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
      {!value && (
        <button 
          onClick={() => (window as any).openAssetLibrary(onChange)}
          className="w-full py-6 bg-slate-50 border border-slate-200 border-dashed rounded-xl flex flex-col items-center gap-2 text-slate-400 hover:text-blue-500 hover:border-blue-500 hover:bg-blue-50/30 transition-all"
        >
          <ImageIcon size={24} />
          <span className="text-[10px] font-bold uppercase">Seleccionar Imagen</span>
        </button>
      )}
      <input 
        type="text" 
        value={value || ''} 
        onChange={(e) => onChange(e.target.value)}
        placeholder="URL de la imagen..."
        className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-[10px] focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-mono"
      />
    </div>
  </div>
);
