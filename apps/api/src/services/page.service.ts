import { PageData } from '@cratweb/schema';
import { Page } from '../models/page.model';
import { ReactExporter } from '../exporters/react';

export class PageService {
  private reactExporter = new ReactExporter();

  async exportPage(id: string, framework: 'react' | 'html' = 'react'): Promise<string> {
    const page = await this.getPageById(id);
    if (!page) throw new Error('Page not found');

    if (framework === 'react') {
      return this.reactExporter.export(page.root);
    }
    
    throw new Error(`Framework ${framework} not supported yet`);
  }
  async getAllPages(): Promise<PageData[]> {
    const pages = await Page.find().lean();
    return pages.map(p => ({
      id: (p as any)._id.toString(),
      title: p.title,
      slug: p.slug,
      root: p.root,
      theme: p.theme
    })) as PageData[];
  }

  async getPageById(id: string): Promise<PageData | null> {
    const page = await Page.findById(id).lean();
    if (!page) return null;
    return {
      id: (page as any)._id.toString(),
      title: page.title,
      slug: page.slug,
      root: page.root,
      theme: page.theme
    } as PageData;
  }

  async createPage(data: Partial<PageData>): Promise<PageData> {
    const newPage = new Page({
      title: data.title || 'Untitled Page',
      slug: data.slug || 'untitled-page',
      root: data.root || {
        id: new Date().getTime().toString(),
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
    });

    await newPage.save();
    return newPage.toJSON() as PageData;
  }

  async updatePage(id: string, data: Partial<PageData>): Promise<PageData | null> {
    const updatedPage = await Page.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true, runValidators: true }
    );
    return updatedPage ? (updatedPage.toJSON() as PageData) : null;
  }

  async deletePage(id: string): Promise<boolean> {
    const result = await Page.findByIdAndDelete(id);
    return result !== null;
  }
}

export const pageService = new PageService();
