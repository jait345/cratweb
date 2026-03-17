import { create } from 'zustand';
import { PageData, PageNode, ComponentType } from '@cratweb/schema';
import { v4 as uuidv4 } from 'uuid';

interface EditorState {
  pageData: PageData;
  selectedNodeId: string | null;
  viewport: 'desktop' | 'tablet' | 'mobile';
  
  // Actions
  setPageData: (data: PageData) => void;
  setSelectedNodeId: (id: string | null) => void;
  setViewport: (viewport: 'desktop' | 'tablet' | 'mobile') => void;
  
  // Node manipulations
  addNode: (parentId: string, type: ComponentType, index?: number) => void;
  updateNodeProps: (nodeId: string, props: Record<string, any>) => void;
  updateNodeStyles: (nodeId: string, styles: any) => void;
  removeNode: (nodeId: string) => void;
  moveNode: (nodeId: string, targetParentId: string, index: number) => void;
}

// Initial state mock (will be replaced by API call eventually)
const initialPageData: PageData = {
  id: uuidv4(),
  title: 'Nueva Página',
  slug: 'nueva-pagina',
  root: {
    id: 'root',
    type: 'Container',
    props: {},
    styles: {
      padding: { top: '40px', bottom: '40px', left: '20px', right: '20px' },
      backgroundColor: '#ffffff'
    },
    children: []
  },
  theme: {
    colors: {
      primary: '#3b82f6',
      secondary: '#64748b',
      accent: '#f59e0b',
      background: '#ffffff',
      text: '#1e293b'
    },
    fonts: {
      heading: 'Inter',
      body: 'Inter'
    }
  }
};

export const useEditorStore = create<EditorState>((set) => ({
  pageData: initialPageData,
  selectedNodeId: null,
  viewport: 'desktop',

  setPageData: (data) => set({ pageData: data }),
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  setViewport: (viewport) => set({ viewport }),

  addNode: (parentId, type, index) => set((state) => {
    const newNode: PageNode = {
      id: uuidv4(),
      type,
      props: {},
      styles: {},
      children: type === 'Container' || type === 'Section' ? [] : undefined
    };

    const newRoot = { ...state.pageData.root };
    
    const findAndAdd = (node: PageNode): boolean => {
      if (node.id === parentId) {
        if (!node.children) node.children = [];
        if (index !== undefined) {
          node.children.splice(index, 0, newNode);
        } else {
          node.children.push(newNode);
        }
        return true;
      }
      if (node.children) {
        for (const child of node.children) {
          if (findAndAdd(child)) return true;
        }
      }
      return false;
    };

    findAndAdd(newRoot);
    return { 
      pageData: { ...state.pageData, root: newRoot },
      selectedNodeId: newNode.id 
    };
  }),

  updateNodeProps: (nodeId, props) => set((state) => {
    const newRoot = { ...state.pageData.root };
    
    const findAndUpdate = (node: PageNode): boolean => {
      if (node.id === nodeId) {
        node.props = { ...node.props, ...props };
        return true;
      }
      if (node.children) {
        for (const child of node.children) {
          if (findAndUpdate(child)) return true;
        }
      }
      return false;
    };

    findAndUpdate(newRoot);
    return { pageData: { ...state.pageData, root: newRoot } };
  }),

  updateNodeStyles: (nodeId, styles) => set((state) => {
    const newRoot = { ...state.pageData.root };
    
    const findAndUpdate = (node: PageNode): boolean => {
      if (node.id === nodeId) {
        node.styles = { ...node.styles, ...styles };
        return true;
      }
      if (node.children) {
        for (const child of node.children) {
          if (findAndUpdate(child)) return true;
        }
      }
      return false;
    };

    findAndUpdate(newRoot);
    return { pageData: { ...state.pageData, root: newRoot } };
  }),

  removeNode: (nodeId) => set((state) => {
    if (nodeId === 'root') return state;
    
    const newRoot = { ...state.pageData.root };
    
    const findAndRemove = (node: PageNode): boolean => {
      if (node.children) {
        const index = node.children.findIndex(c => c.id === nodeId);
        if (index !== -1) {
          node.children.splice(index, 1);
          return true;
        }
        for (const child of node.children) {
          if (findAndRemove(child)) return true;
        }
      }
      return false;
    };

    findAndRemove(newRoot);
    return { 
      pageData: { ...state.pageData, root: newRoot },
      selectedNodeId: state.selectedNodeId === nodeId ? null : state.selectedNodeId
    };
  }),

  moveNode: (nodeId, targetParentId, index) => set((state) => {
    const newRoot = { ...state.pageData.root };
    let nodeToMove: PageNode | null = null;

    // First find and remove the node
    const findAndRemove = (node: PageNode): boolean => {
      if (node.children) {
        const idx = node.children.findIndex(c => c.id === nodeId);
        if (idx !== -1) {
          [nodeToMove] = node.children.splice(idx, 1);
          return true;
        }
        for (const child of node.children) {
          if (findAndRemove(child)) return true;
        }
      }
      return false;
    };

    findAndRemove(newRoot);

    if (!nodeToMove) return state;

    // Then find target and insert
    const findAndInsert = (node: PageNode): boolean => {
      if (node.id === targetParentId) {
        if (!node.children) node.children = [];
        node.children.splice(index, 0, nodeToMove!);
        return true;
      }
      if (node.children) {
        for (const child of node.children) {
          if (findAndInsert(child)) return true;
        }
      }
      return false;
    };

    findAndInsert(newRoot);
    return { pageData: { ...state.pageData, root: newRoot } };
  })
}));
