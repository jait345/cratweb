import React from 'react';
import { componentRegistry } from '../../registry';
import { DraggableSidebarItem } from '../editor/DraggableSidebarItem';
import * as LucideIcons from 'lucide-react';

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-gray-100 border-r h-full p-4 overflow-y-auto">
      <h2 className="text-lg font-bold mb-6 text-gray-800 border-b pb-2 flex items-center gap-2">
        <LucideIcons.LayoutGrid size={20} className="text-blue-600" />
        Componentes
      </h2>
      <div className="grid grid-cols-1 gap-3">
        {Object.values(componentRegistry).map((comp) => {
          // Fallback to Box if icon doesn't exist
          const Icon = (LucideIcons as any)[comp.icon] || LucideIcons.Box;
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
