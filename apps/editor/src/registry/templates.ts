import { PageNode } from '@cratweb/schema';
import { v4 as uuidv4 } from 'uuid';

export interface TemplateDefinition {
  id: string;
  name: string;
  category: 'Hero' | 'Features' | 'Pricing' | 'Contact' | 'Content';
  thumbnail?: string;
  root: PageNode;
}

export const generateIds = (node: PageNode): PageNode => {
  const newNode = { ...node, id: uuidv4() };
  if (newNode.children) {
    newNode.children = newNode.children.map(generateIds);
  }
  return newNode;
};

export const templates: TemplateDefinition[] = [
  {
    id: 'hero-standard',
    name: 'Hero Clásico',
    category: 'Hero',
    root: {
      id: '',
      type: 'HeroSection',
      props: {
        title: 'Impulsa tu Negocio Digital',
        subtitle: 'La plataforma más completa para crear sitios web de alto impacto sin escribir código.',
        ctaText: 'Empezar Gratis',
        ctaLink: '#'
      },
      styles: {
        padding: { top: '80px', bottom: '80px' },
        backgroundColor: '#f9fafb'
      }
    }
  },
  {
    id: 'features-grid',
    name: 'Grid de Características',
    category: 'Features',
    root: {
      id: '',
      type: 'Section',
      props: {},
      styles: {
        padding: { top: '60px', bottom: '60px' }
      },
      children: [
        {
          id: '',
          type: 'Container',
          props: {},
          styles: {
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '30px'
          } as any,
          children: [
            {
              id: '',
              type: 'Container',
              props: {},
              styles: { padding: '20px', border: '1px solid #eee', borderRadius: '8px' },
              children: [
                { id: '', type: 'Text', props: { text: 'Rápido' }, styles: { fontWeight: 'bold', marginBottom: '10px' } },
                { id: '', type: 'Text', props: { text: 'Optimizado para la velocidad y el rendimiento.' }, styles: { fontSize: '14px', color: '#666' } }
              ]
            },
            {
              id: '',
              type: 'Container',
              props: {},
              styles: { padding: '20px', border: '1px solid #eee', borderRadius: '8px' },
              children: [
                { id: '', type: 'Text', props: { text: 'Seguro' }, styles: { fontWeight: 'bold', marginBottom: '10px' } },
                { id: '', type: 'Text', props: { text: 'Protección de datos y cifrado de extremo a extremo.' }, styles: { fontSize: '14px', color: '#666' } }
              ]
            },
            {
              id: '',
              type: 'Container',
              props: {},
              styles: { padding: '20px', border: '1px solid #eee', borderRadius: '8px' },
              children: [
                { id: '', type: 'Text', props: { text: 'Escalable' }, styles: { fontWeight: 'bold', marginBottom: '10px' } },
                { id: '', type: 'Text', props: { text: 'Crece junto con tu negocio sin complicaciones.' }, styles: { fontSize: '14px', color: '#666' } }
              ]
            }
          ]
        }
      ]
    }
  },
  {
    id: 'pricing-basic',
    name: 'Tablas de Precios',
    category: 'Pricing',
    root: {
      id: '',
      type: 'Section',
      props: {},
      styles: { padding: { top: '60px', bottom: '60px' }, backgroundColor: '#f8fafc' },
      children: [
        {
          id: '',
          type: 'Container',
          props: {},
          styles: { textAlign: 'center', marginBottom: '40px' } as any,
          children: [
            { id: '', type: 'Text', props: { text: 'Planes Flexibles' }, styles: { fontSize: '32px', fontWeight: 'bold' } },
            { id: '', type: 'Text', props: { text: 'Elige el plan que mejor se adapte a tus necesidades' }, styles: { color: '#64748b' } }
          ]
        }
      ]
    }
  },
  {
    id: 'contact-simple',
    name: 'Formulario de Contacto',
    category: 'Contact',
    root: {
      id: '',
      type: 'Section',
      props: {},
      styles: { padding: { top: '60px', bottom: '60px' } },
      children: [
        {
          id: '',
          type: 'Container',
          props: {},
          styles: { maxWidth: '600px', margin: '0 auto' } as any,
          children: [
            { id: '', type: 'Text', props: { text: 'Contáctanos' }, styles: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' } },
            { id: '', type: 'Button', props: { label: 'Enviar Mensaje', variant: 'primary' }, styles: { width: '100%', padding: '12px' } }
          ]
        }
      ]
    }
  }
];
