import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { ComponentType } from '@cratweb/schema';
import { LucideIcon } from 'lucide-react';

interface DraggableSidebarItemProps {
  type: ComponentType;
  name: string;
  icon: LucideIcon;
}

export const DraggableSidebarItem: React.FC<DraggableSidebarItemProps> = ({ type, name, icon: Icon }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `new-${type}`,
    data: {
      type: 'new-component',
      componentType: type
    }
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`p-3 bg-white border rounded shadow-sm hover:border-blue-500 cursor-grab flex items-center gap-2 transition-all ${
        isDragging ? 'opacity-50 ring-2 ring-blue-500' : ''
      }`}
    >
      <Icon size={18} className="text-gray-500" />
      <span className="text-sm font-medium">{name}</span>
    </div>
  );
};
