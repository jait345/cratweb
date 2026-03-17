import z from 'zod';

export type ComponentType = 
  | 'HeroSection' 
  | 'Button' 
  | 'Text' 
  | 'Image' 
  | 'Section' 
  | 'Container' 
  | 'Navbar' 
  | 'Footer';

export const ComponentTypeSchema = z.enum([
  'HeroSection',
  'Button',
  'Text',
  'Image',
  'Section',
  'Container',
  'Navbar',
  'Footer',
]);

export const StylesSchema = z.object({
  backgroundColor: z.string().optional(),
  color: z.string().optional(),
  padding: z.object({
    top: z.string().optional(),
    bottom: z.string().optional(),
    left: z.string().optional(),
    right: z.string().optional(),
  }).optional(),
  margin: z.object({
    top: z.string().optional(),
    bottom: z.string().optional(),
    left: z.string().optional(),
    right: z.string().optional(),
  }).optional(),
  fontSize: z.string().optional(),
  fontWeight: z.string().optional(),
  borderRadius: z.string().optional(),
  responsive: z.record(z.string(), z.any()).optional(), // Simplified for now
}).optional();

export const PageNodeSchema: z.ZodType<PageNode> = z.lazy(() => z.object({
  id: z.string().uuid(),
  type: ComponentTypeSchema,
  props: z.record(z.string(), z.any()),
  styles: StylesSchema as any,
  children: z.array(PageNodeSchema).optional(),
}));

export interface ResponsiveValue<T> {
  desktop: T;
  tablet?: T;
  mobile?: T;
}

export interface Styles {
  backgroundColor?: string;
  color?: string;
  padding?: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
  };
  margin?: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
  };
  fontSize?: string;
  fontWeight?: string;
  borderRadius?: string;
  responsive?: {
    tablet?: Partial<Omit<Styles, 'responsive'>>;
    mobile?: Partial<Omit<Styles, 'responsive'>>;
  };
}

export interface PageNode {
  id: string;
  type: ComponentType;
  props: Record<string, any>;
  styles: Styles;
  children?: PageNode[];
}

export interface PageData {
  id: string;
  title: string;
  slug: string;
  root: PageNode;
  theme: {
    colors: {
      primary: string;
      secondary: string;
      accent: string;
      background: string;
      text: string;
    };
    fonts: {
      heading: string;
      body: string;
    };
  };
}

export interface ProjectData {
  id: string;
  name: string;
  pages: PageData[];
  createdAt: string;
  updatedAt: string;
}
