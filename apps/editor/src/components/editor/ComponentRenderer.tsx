import React from 'react';
import { PageNode } from '@cratweb/schema';
import { useEditorStore } from '../../store/editorStore';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useDroppable } from '@dnd-kit/core';
import { Button, Hero, Container, Navbar, Footer, Section } from '@cratweb/ui-kit';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ComponentRendererProps {
  node: PageNode;
  preview?: boolean;
}

export const ComponentRenderer: React.FC<ComponentRendererProps> = ({ node, preview = false }) => {
  const setSelectedNodeId = useEditorStore((state) => state.setSelectedNodeId);
  const selectedNodeId = useEditorStore((state) => state.selectedNodeId);
  
  const isSelected = !preview && selectedNodeId === node.id;
  const isContainer = ['Container', 'Section', 'HeroSection'].includes(node.type);

  const { setNodeRef, isOver } = useDroppable({
    id: `droppable-${node.id}`,
    disabled: preview || !isContainer,
    data: {
      type: 'container',
      nodeId: node.id
    }
  });

  const handleClick = (e: React.MouseEvent) => {
    if (preview) return;
    e.stopPropagation();
    setSelectedNodeId(node.id);
  };

  const renderChildren = () => {
    if (!node.children) return null;
    return node.children.map((child) => (
      <ComponentRenderer key={child.id} node={child} preview={preview} />
    ));
  };

  const getResponsiveStyles = (): React.CSSProperties => {
    const viewport = useEditorStore.getState().viewport;
    const base = node.styles;
    const responsive = node.styles.responsive || {};
    
    let styles = { ...base };
    
    if (viewport === 'tablet' && responsive.tablet) {
      styles = { ...styles, ...responsive.tablet };
    } else if (viewport === 'mobile' && responsive.mobile) {
      // Mobile inherits from tablet if tablet is defined, or from base
      if (responsive.tablet) {
        styles = { ...styles, ...responsive.tablet };
      }
      styles = { ...styles, ...responsive.mobile };
    }

    return {
      backgroundColor: styles.backgroundColor,
      color: styles.color,
      paddingTop: styles.padding?.top,
      paddingBottom: styles.padding?.bottom,
      paddingLeft: styles.padding?.left,
      paddingRight: styles.padding?.right,
      marginTop: styles.margin?.top,
      marginBottom: styles.margin?.bottom,
      marginLeft: styles.margin?.left,
      marginRight: styles.margin?.right,
      fontSize: styles.fontSize,
      fontWeight: styles.fontWeight,
      borderRadius: styles.borderRadius,
    };
  };

  const baseStyles = getResponsiveStyles();

  const selectionClass = isSelected ? 'ring-2 ring-blue-500 ring-inset' : (!preview ? 'hover:ring-1 hover:ring-blue-300 hover:ring-inset' : '');
  const dropClass = isOver && !preview ? 'bg-blue-50 bg-opacity-30 ring-2 ring-blue-400 ring-dashed' : '';

  switch (node.type) {
    case 'Container':
      return (
        <div 
          ref={setNodeRef}
          onClick={handleClick}
          className={cn('transition-all relative', selectionClass, dropClass)}
        >
          <Container style={baseStyles}>
            {renderChildren()}
            {node.children?.length === 0 && !preview && (
              <div className="p-12 text-gray-300 text-center border-2 border-dashed border-gray-100 rounded-lg">
                Arrastra componentes aquí (Contenedor)
              </div>
            )}
          </Container>
        </div>
      );
    
    case 'Section':
      return (
        <div 
          ref={setNodeRef}
          onClick={handleClick}
          className={cn('transition-all relative', selectionClass, dropClass)}
        >
          <Section style={baseStyles}>
            <Container>
              {renderChildren()}
              {node.children?.length === 0 && !preview && (
                <div className="p-12 text-gray-300 text-center border-2 border-dashed border-gray-100 rounded-lg">
                  Arrastra componentes aquí (Sección)
                </div>
              )}
            </Container>
          </Section>
        </div>
      );

    case 'HeroSection':
      return (
        <div 
          ref={setNodeRef}
          onClick={handleClick}
          className={cn('transition-all relative', selectionClass, dropClass)}
        >
          <Hero
            title={node.props.title || 'Título Hero'}
            subtitle={node.props.subtitle}
            ctaText={node.props.ctaText}
            ctaLink={node.props.ctaLink}
            style={baseStyles}
          >
            {renderChildren()}
          </Hero>
        </div>
      );

    case 'Button':
      return (
        <div onClick={handleClick} className={cn('inline-block transition-all relative', selectionClass)}>
          <Button
            label={node.props.label || 'Haz clic aquí'}
            variant={node.props.variant || 'primary'}
            style={baseStyles}
          />
        </div>
      );

    case 'Text':
      return (
        <div onClick={handleClick} className={cn('transition-all relative', selectionClass)}>
          <p style={baseStyles} className="py-2">
            {node.props.text || 'Escribe algo aquí...'}
          </p>
        </div>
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
        <div onClick={handleClick} className={cn('transition-all relative', selectionClass)}>
          <Navbar
            logo={node.props.logo || 'CratWeb'}
            links={node.props.links || []}
            style={baseStyles}
          />
        </div>
      );

    case 'Footer':
      return (
        <div onClick={handleClick} className={cn('transition-all relative', selectionClass)}>
          <Footer
            copyright={node.props.copyright || `© ${new Date().getFullYear()} CratWeb.`}
            links={node.props.links || []}
            style={baseStyles}
          />
        </div>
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
