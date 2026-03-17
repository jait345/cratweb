import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { Layout } from 'lucide-react';

interface DraggableTemplateItemProps {
  id: string;
  name: string;
  category: string;
}

export const DraggableTemplateItem: React.FC<DraggableTemplateItemProps> = ({ id, name, category }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `template-${id}`,
    data: {
      type: 'new-template',
      templateId: id
    }
  });

  return (
    <motion.div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      className={`group relative p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-blue-500 hover:shadow-md cursor-grab transition-all ${
        isDragging ? 'opacity-30 ring-2 ring-blue-500 ring-offset-2' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
          <Layout size={16} />
        </div>
        <span className="text-[9px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full uppercase tracking-tighter">
          {category}
        </span>
      </div>
      <h4 className="text-xs font-bold text-slate-700 truncate">{name}</h4>
      <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">Bloque pre-diseñado listo para usar</p>
    </motion.div>
  );
};
