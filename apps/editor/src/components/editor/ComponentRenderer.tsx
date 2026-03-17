import React from 'react';
import { PageNode } from '@cratweb/schema';
import { useEditorStore } from '../../store/editorStore';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ComponentRendererProps {
  node: PageNode;
}

export const ComponentRenderer: React.FC<ComponentRendererProps> = ({ node }) => {
  const setSelectedNodeId = useEditorStore((state) => state.setSelectedNodeId);
  const selectedNodeId = useEditorStore((state) => state.selectedNodeId);
  
  const isSelected = selectedNodeId === node.id;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedNodeId(node.id);
  };

  const renderChildren = () => {
    if (!node.children) return null;
    return node.children.map((child) => (
      <ComponentRenderer key={child.id} node={child} />
    ));
  };

  const baseStyles = {
    backgroundColor: node.styles.backgroundColor,
    color: node.styles.color,
    paddingTop: node.styles.padding?.top,
    paddingBottom: node.styles.padding?.bottom,
    paddingLeft: node.styles.padding?.left,
    paddingRight: node.styles.padding?.right,
    marginTop: node.styles.margin?.top,
    marginBottom: node.styles.margin?.bottom,
    marginLeft: node.styles.margin?.left,
    marginRight: node.styles.margin?.right,
    fontSize: node.styles.fontSize,
    fontWeight: node.styles.fontWeight,
    borderRadius: node.styles.borderRadius,
  };

  const selectionClass = isSelected ? 'ring-2 ring-blue-500 ring-inset' : 'hover:ring-1 hover:ring-blue-300 hover:ring-inset';

  switch (node.type) {
    case 'Container':
      return (
        <div 
          onClick={handleClick}
          style={baseStyles}
          className={cn('w-full min-h-[50px] transition-all relative', selectionClass)}
        >
          {renderChildren()}
          {node.children?.length === 0 && (
            <div className="p-4 text-gray-300 text-center border-2 border-dashed border-gray-100 rounded">
              Contenedor vacío
            </div>
          )}
        </div>
      );
    
    case 'Section':
      return (
        <section 
          onClick={handleClick}
          style={baseStyles}
          className={cn('w-full min-h-[100px] transition-all relative', selectionClass)}
        >
          {renderChildren()}
        </section>
      );

    case 'Button':
      return (
        <button
          onClick={handleClick}
          style={baseStyles}
          className={cn(
            'px-4 py-2 bg-blue-600 text-white rounded transition-all relative',
            selectionClass
          )}
        >
          {node.props.label || 'Botón'}
        </button>
      );

    case 'Text':
      return (
        <p
          onClick={handleClick}
          style={baseStyles}
          className={cn('transition-all relative', selectionClass)}
        >
          {node.props.text || 'Escribe algo aquí...'}
        </p>
      );

    case 'HeroSection':
      return (
        <div 
          onClick={handleClick}
          style={baseStyles}
          className={cn('w-full py-20 px-10 bg-gray-900 text-white flex flex-col items-center text-center gap-6 transition-all relative', selectionClass)}
        >
          <h1 className="text-5xl font-bold">{node.props.title || 'Título del Hero'}</h1>
          <p className="text-xl text-gray-300 max-w-2xl">{node.props.subtitle || 'Subtítulo descriptivo para tu sitio web.'}</p>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-blue-600 rounded-lg font-medium">Empezar</button>
            <button className="px-6 py-3 bg-white/10 rounded-lg font-medium backdrop-blur-sm">Saber más</button>
          </div>
        </div>
      );

    case 'Image':
      return (
        <div 
          onClick={handleClick}
          style={baseStyles}
          className={cn('w-full aspect-video bg-gray-100 flex items-center justify-center overflow-hidden rounded-lg transition-all relative', selectionClass)}
        >
          {node.props.src ? (
            <img src={node.props.src} alt={node.props.alt || ''} className="w-full h-full object-cover" />
          ) : (
            <div className="text-gray-400 flex flex-col items-center gap-2">
              <span className="text-sm">Imagen</span>
            </div>
          )}
        </div>
      );

    default:
      return (
        <div onClick={handleClick} className={cn('p-4 border bg-yellow-50', selectionClass)}>
          Componente {node.type} no implementado
        </div>
      );
  }
};
