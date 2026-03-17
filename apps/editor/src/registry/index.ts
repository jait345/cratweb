import { ComponentType } from '@cratweb/schema';

export interface EditableProp {
  name: string;
  type: 'text' | 'url' | 'select' | 'color' | 'number';
  label: string;
  options?: string[];
}

export interface ComponentDefinition {
  type: ComponentType;
  name: string;
  icon: string;
  defaultProps: Record<string, any>;
  editableProps: EditableProp[];
}

export const componentRegistry: Record<ComponentType, ComponentDefinition> = {
  HeroSection: {
    type: 'HeroSection',
    name: 'Sección Hero',
    icon: 'layout-hero',
    defaultProps: {
      title: 'Bienvenido a CratWeb',
      subtitle: 'El constructor de sitios definitivo',
      ctaText: 'Empezar ahora',
      ctaLink: '#'
    },
    editableProps: [
      { name: 'title', type: 'text', label: 'Título Principal' },
      { name: 'subtitle', type: 'text', label: 'Subtítulo' },
      { name: 'ctaText', type: 'text', label: 'Texto del Botón' },
      { name: 'ctaLink', type: 'url', label: 'Enlace del Botón' }
    ]
  },
  Button: {
    type: 'Button',
    name: 'Botón Estándar',
    icon: 'button-icon',
    defaultProps: {
      label: 'Haz clic aquí',
      variant: 'primary',
      link: '#'
    },
    editableProps: [
      { name: 'label', type: 'text', label: 'Texto del Botón' },
      { name: 'variant', type: 'select', label: 'Estilo', options: ['primary', 'secondary', 'outline'] },
      { name: 'link', type: 'url', label: 'Enlace' }
    ]
  },
  Text: {
    type: 'Text',
    name: 'Párrafo de Texto',
    icon: 'text-icon',
    defaultProps: {
      text: 'Escribe algo aquí...'
    },
    editableProps: [
      { name: 'text', type: 'text', label: 'Contenido' }
    ]
  },
  Image: {
    type: 'Image',
    name: 'Imagen',
    icon: 'image-icon',
    defaultProps: {
      src: 'https://via.placeholder.com/400x300',
      alt: 'Descripción de la imagen'
    },
    editableProps: [
      { name: 'src', type: 'url', label: 'URL de la Imagen' },
      { name: 'alt', type: 'text', label: 'Texto Alternativo' }
    ]
  },
  Section: {
    type: 'Section',
    name: 'Sección Contenedora',
    icon: 'layout-section',
    defaultProps: {},
    editableProps: []
  },
  Container: {
    type: 'Container',
    name: 'Contenedor',
    icon: 'layout-container',
    defaultProps: {},
    editableProps: []
  },
  Navbar: {
    type: 'Navbar',
    name: 'Barra de Navegación',
    icon: 'layout-navbar',
    defaultProps: {
      logo: 'CratWeb',
      links: [
        { label: 'Inicio', href: '/' },
        { label: 'Servicios', href: '/services' },
        { label: 'Contacto', href: '/contact' }
      ]
    },
    editableProps: [
      { name: 'logo', type: 'text', label: 'Nombre del Logo' }
    ]
  },
  Footer: {
    type: 'Footer',
    name: 'Pie de Página',
    icon: 'layout-footer',
    defaultProps: {
      copyright: `© ${new Date().getFullYear()} CratWeb. Todos los derechos reservados.`
    },
    editableProps: [
      { name: 'copyright', type: 'text', label: 'Texto de Copyright' }
    ]
  }
};
