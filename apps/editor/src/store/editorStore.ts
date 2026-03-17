import { create } from 'zustand';
import { PageData, PageNode, ComponentType } from '@cratweb/schema';
import { v4 as uuidv4 } from 'uuid';

interface EditorState {
  pageData: PageData;
  selectedNodeId: string | null;
  viewport: 'desktop' | 'tablet' | 'mobile';
  history: PageData[];
  historyIndex: number;
  
  // Actions
  setPageData: (data: PageData) => void;
  setSelectedNodeId: (id: string | null) => void;
  setViewport: (viewport: 'desktop' | 'tablet' | 'mobile') => void;
  
  // Undo/Redo
  undo: () => void;
  redo: () => void;
  pushHistory: (data: PageData) => void;
  
  // Node manipulations
  addNode: (parentId: string, type: ComponentType, index?: number) => void;
  addTemplate: (parentId: string, templateRoot: PageNode, index?: number) => void;
  updateNodeProps: (nodeId: string, props: Record<string, any>) => void;
  updateNodeStyles: (nodeId: string, styles: any) => void;
  removeNode: (nodeId: string) => void;
  moveNode: (nodeId: string, targetParentId: string, index: number) => void;
  updateCustomCSS: (css: string) => void;
}

// Initial state mock (will be replaced by API call eventually)
const initialPageData: PageData = {
  id: uuidv4(),
  title: 'Nueva Página',
  slug: 'nueva-pagina',
  customCSS: '',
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

export const useEditorStore = create<EditorState>((set, get) => ({
  pageData: initialPageData,
  selectedNodeId: null,
  viewport: 'desktop',
  history: [initialPageData],
  historyIndex: 0,

  setPageData: (data) => set({ pageData: data }),
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  setViewport: (viewport) => set({ viewport }),

  pushHistory: (data) => {
    const { history, historyIndex } = get();
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(JSON.parse(JSON.stringify(data)));
    
    // Limit history size to 50
    if (newHistory.length > 50) newHistory.shift();
    
    set({ 
      history: newHistory, 
      historyIndex: newHistory.length - 1 
    });
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex > 0) {
      const prevData = history[historyIndex - 1];
      set({ 
        pageData: JSON.parse(JSON.stringify(prevData)), 
        historyIndex: historyIndex - 1 
      });
    }
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex < history.length - 1) {
      const nextData = history[historyIndex + 1];
      set({ 
        pageData: JSON.parse(JSON.stringify(nextData)), 
        historyIndex: historyIndex + 1 
      });
    }
  },

  addNode: (parentId, type, index) => set((state) => {
    const newNode: PageNode = {
      id: uuidv4(),
      type,
      props: {},
      styles: {},
      children: type === 'Container' || type === 'Section' ? [] : undefined
    };

    const newRoot = JSON.parse(JSON.stringify(state.pageData.root));
    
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
    const newPageData = { ...state.pageData, root: newRoot };
    
    // Push to history
    setTimeout(() => state.pushHistory(newPageData), 0);

    return { 
      pageData: newPageData,
      selectedNodeId: newNode.id 
    };
  }),

  addTemplate: (parentId, templateRoot, index) => set((state) => {
    const newRoot = JSON.parse(JSON.stringify(state.pageData.root));
    
    // Function to recursively generate new IDs for the template
    const generateNewIds = (node: PageNode): PageNode => {
      const newNode = { ...node, id: uuidv4() };
      if (newNode.children) {
        newNode.children = newNode.children.map(generateNewIds);
      }
      return newNode;
    };

    const templateWithNewIds = generateNewIds(templateRoot);

    const findAndAdd = (node: PageNode): boolean => {
      if (node.id === parentId) {
        if (!node.children) node.children = [];
        if (index !== undefined) {
          node.children.splice(index, 0, templateWithNewIds);
        } else {
          node.children.push(templateWithNewIds);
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
    const newPageData = { ...state.pageData, root: newRoot };
    
    setTimeout(() => state.pushHistory(newPageData), 0);

    return { 
      pageData: newPageData,
      selectedNodeId: templateWithNewIds.id 
    };
  }),

  updateNodeProps: (nodeId, props) => set((state) => {
    const newRoot = JSON.parse(JSON.stringify(state.pageData.root));
    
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
    const newPageData = { ...state.pageData, root: newRoot };
    
    // Push to history
    setTimeout(() => state.pushHistory(newPageData), 0);

    return { pageData: newPageData };
  }),

  updateNodeStyles: (nodeId, styles) => set((state) => {
    const newRoot = JSON.parse(JSON.stringify(state.pageData.root));
    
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
    const newPageData = { ...state.pageData, root: newRoot };
    
    // Push to history
    setTimeout(() => state.pushHistory(newPageData), 0);

    return { pageData: newPageData };
  }),

  removeNode: (nodeId) => set((state) => {
    if (nodeId === 'root') return state;

    const newRoot = JSON.parse(JSON.stringify(state.pageData.root));
    
    const findAndRemove = (node: PageNode): boolean => {
      if (node.children) {
        const index = node.children.findIndex(child => child.id === nodeId);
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
    const newPageData = { ...state.pageData, root: newRoot };
    
    // Push to history
    setTimeout(() => state.pushHistory(newPageData), 0);

    return { 
      pageData: newPageData,
      selectedNodeId: null 
    };
  }),

  updateCustomCSS: (css) => set((state) => {
    const newPageData = { ...state.pageData, customCSS: css };
    
    // Push to history
    setTimeout(() => state.pushHistory(newPageData), 0);

    return { pageData: newPageData };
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
