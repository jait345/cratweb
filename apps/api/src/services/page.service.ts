import { PageData, PageNodeSchema } from '@cratweb/schema';
import { v4 as uuidv4 } from 'uuid';

// In-memory store for demonstration purposes
const pages: Map<string, PageData> = new Map();

export class PageService {
  async getAllPages(): Promise<PageData[]> {
    return Array.from(pages.values());
  }

  async getPageById(id: string): Promise<PageData | undefined> {
    return pages.get(id);
  }

  async createPage(data: Partial<PageData>): Promise<PageData> {
    const id = uuidv4();
    const newPage: PageData = {
      id,
      title: data.title || 'Untitled Page',
      slug: data.slug || `page-${id.slice(0, 8)}`,
      root: data.root || {
        id: uuidv4(),
        type: 'Container',
        props: {},
        styles: {},
        children: []
      },
      theme: data.theme || {
        colors: {
          primary: '#007bff',
          secondary: '#6c757d',
          accent: '#28a745',
          background: '#ffffff',
          text: '#212529'
        },
        fonts: {
          heading: 'Inter',
          body: 'Inter'
        }
      }
    };

    // Validar con el esquema de Zod si es necesario
    // PageNodeSchema.parse(newPage.root);

    pages.set(id, newPage);
    return newPage;
  }

  async updatePage(id: string, data: Partial<PageData>): Promise<PageData | undefined> {
    const existingPage = pages.get(id);
    if (!existingPage) return undefined;

    const updatedPage = { ...existingPage, ...data, id };
    pages.set(id, updatedPage);
    return updatedPage;
  }

  async deletePage(id: string): Promise<boolean> {
    return pages.delete(id);
  }
}

export const pageService = new PageService();
