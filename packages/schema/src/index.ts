export type ComponentType = 
  | 'HeroSection' 
  | 'Button' 
  | 'Text' 
  | 'Image' 
  | 'Section' 
  | 'Container' 
  | 'Navbar' 
  | 'Footer';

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
