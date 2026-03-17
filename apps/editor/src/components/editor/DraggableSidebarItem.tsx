import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { ComponentType } from '@cratweb/schema';
import { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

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
    <motion.div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      className={`group flex flex-col items-center justify-center p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-blue-500 hover:shadow-md hover:shadow-blue-500/5 cursor-grab transition-all duration-300 ${
        isDragging ? 'opacity-30 ring-2 ring-blue-500 ring-offset-2' : ''
      }`}
    >
      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center mb-3 group-hover:bg-blue-50 transition-colors duration-300">
        <Icon size={20} className="text-slate-400 group-hover:text-blue-600 transition-colors duration-300" />
      </div>
      <span className="text-[10px] font-bold text-slate-500 group-hover:text-blue-600 uppercase tracking-tighter transition-colors duration-300">
        {name}
      </span>
    </motion.div>
  );
};
