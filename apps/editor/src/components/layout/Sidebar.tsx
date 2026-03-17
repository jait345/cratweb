import React from 'react';
import { componentRegistry } from '../../registry';
import { DraggableSidebarItem } from '../editor/DraggableSidebarItem';
import { 
  Type, 
  Image as ImageIcon, 
  Square, 
  Columns, 
  Layout, 
  Navigation, 
  MousePointer2,
  Footprints
} from 'lucide-react';

const iconMap: Record<string, any> = {
  'Text': Type,
  'Image': ImageIcon,
  'Button': MousePointer2,
  'Container': Square,
  'Section': Layout,
  'Navbar': Navigation,
  'Footer': Footprints,
  'HeroSection': Columns
};

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-gray-50 border-r h-full p-4 overflow-y-auto">
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">Componentes</h2>
      <div className="flex flex-col gap-2">
        {Object.values(componentRegistry).map((comp) => {
          const Icon = iconMap[comp.type] || Square;
          return (
            <DraggableSidebarItem
              key={comp.type}
              type={comp.type as any}
              name={comp.name}
              icon={Icon}
            />
          );
        })}
      </div>
    </aside>
  );
};
