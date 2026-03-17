import React from 'react';
import { PageNode } from '@cratweb/schema';
import { useEditorStore } from '../../store/editorStore';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Button, Hero, Container } from '@cratweb/ui-kit';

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

  const baseStyles: React.CSSProperties = {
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
        <Container 
          style={baseStyles}
        >
          <div 
            onClick={handleClick}
            className={cn('w-full min-h-[50px] transition-all relative', selectionClass)}
          >
            {renderChildren()}
            {node.children?.length === 0 && (
              <div className="p-4 text-gray-300 text-center border-2 border-dashed border-gray-100 rounded">
                Contenedor vacío
              </div>
            )}
          </div>
        </Container>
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

    case 'HeroSection':
      return (
        <Hero
          title={node.props.title || 'Título Hero'}
          subtitle={node.props.subtitle}
          ctaText={node.props.ctaText}
          ctaLink={node.props.ctaLink}
          style={baseStyles}
          onClick={handleClick}
          className={cn('transition-all relative', selectionClass)}
        >
          {renderChildren()}
        </Hero>
      );

    case 'Button':
      return (
        <Button
          label={node.props.label || 'Haz clic aquí'}
          variant={node.props.variant || 'primary'}
          style={baseStyles}
          onClick={handleClick}
          className={cn('transition-all relative', selectionClass)}
        />
      );

    case 'Text':
      return (
        <p
          onClick={handleClick}
          style={baseStyles}
          className={cn('transition-all relative py-2', selectionClass)}
        >
          {node.props.text || 'Escribe algo aquí...'}
        </p>
      );

    case 'Image':
      return (
        <div 
          onClick={handleClick}
          className={cn('transition-all relative inline-block', selectionClass)}
        >
          <img
            src={node.props.src || 'https://via.placeholder.com/400x300'}
            alt={node.props.alt || 'Placeholder'}
            style={baseStyles}
            className="max-w-full h-auto rounded"
          />
        </div>
      );

    case 'Navbar':
      return (
        <nav
          onClick={handleClick}
          style={baseStyles}
          className={cn('w-full flex items-center justify-between px-6 py-4 bg-white border-b transition-all relative', selectionClass)}
        >
          <div className="font-bold text-xl">{node.props.brand || 'CratWeb'}</div>
          <div className="flex gap-4">
            <span className="text-sm text-gray-600">Inicio</span>
            <span className="text-sm text-gray-600">Servicios</span>
            <span className="text-sm text-gray-600">Contacto</span>
          </div>
        </nav>
      );

    case 'Footer':
      return (
        <footer
          onClick={handleClick}
          style={baseStyles}
          className={cn('w-full py-10 px-6 bg-gray-900 text-white transition-all relative mt-auto', selectionClass)}
        >
          <div className="text-center">
            <p className="text-sm opacity-60">
              {node.props.copyright || `© ${new Date().getFullYear()} CratWeb. Todos los derechos reservados.`}
            </p>
          </div>
        </footer>
      );

    default:
      return (
        <div 
          onClick={handleClick}
          className={cn('p-4 border border-red-200 bg-red-50 text-red-500 text-xs rounded transition-all relative', selectionClass)}
        >
          Componente desconocido: {node.type}
        </div>
      );
  }
};
