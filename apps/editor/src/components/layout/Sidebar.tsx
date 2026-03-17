import React, { useState } from 'react';
import { componentRegistry } from '../../registry';
import { templates } from '../../registry/templates';
import { DraggableSidebarItem } from '../editor/DraggableSidebarItem';
import { DraggableTemplateItem } from '../editor/DraggableTemplateItem';
import * as LucideIcons from 'lucide-react';

export const Sidebar = () => {
  const [activeTab, setActiveTab] = useState<'components' | 'templates'>('components');

  const categories = [
    { name: 'Estructura', types: ['Section', 'Container'] },
    { name: 'Contenido', types: ['Text', 'Image', 'Button'] },
    { name: 'Navegación', types: ['Navbar', 'Footer', 'HeroSection'] }
  ];

  return (
    <div className="w-full h-full bg-white flex flex-col">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50">
        <div className="flex bg-slate-200/50 p-1 rounded-xl mb-6">
          <button 
            onClick={() => setActiveTab('components')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
              activeTab === 'components' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <LucideIcons.Box size={14} />
            Componentes
          </button>
          <button 
            onClick={() => setActiveTab('templates')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
              activeTab === 'templates' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <LucideIcons.LayoutTemplate size={14} />
            Plantillas
          </button>
        </div>

        <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em] flex items-center gap-3">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
          {activeTab === 'components' ? 'Biblioteca' : 'Marketplace'}
        </h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        {activeTab === 'components' ? (
          <div className="space-y-8">
            {categories.map((cat) => (
              <div key={cat.name} className="space-y-4">
                <h3 className="px-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-4 h-px bg-slate-100"></span>
                  {cat.name}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {cat.types.map((type) => {
                    const comp = componentRegistry[type as any];
                    if (!comp) return null;
                    const Icon = (LucideIcons as any)[comp.icon] || LucideIcons.Box;
                    return (
                      <DraggableSidebarItem
                        key={comp.type}
                        type={comp.type}
                        name={comp.name}
                        icon={Icon}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              {templates.map((template) => (
                <DraggableTemplateItem
                  key={template.id}
                  id={template.id}
                  name={template.name}
                  category={template.category}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="p-4 border-t border-slate-100 bg-slate-50/30">
        <div className="p-3 bg-blue-50 rounded-2xl flex items-center gap-3 border border-blue-100">
          <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-sm">
            <LucideIcons.Zap size={16} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-blue-700 uppercase">Tip Pro</span>
            <span className="text-[11px] text-blue-600/80 font-medium">Usa Shift + D para duplicar</span>
          </div>
        </div>
      </div>
    </div>
  );
};
