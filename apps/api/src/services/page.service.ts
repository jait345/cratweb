import { PageData } from '@cratweb/schema';
import { Page } from '../models/page.model';
import { Project } from '../models/project.model';
import { ReactExporter } from '../exporters/react';
import { HTMLExporter } from '../exporters/html';
import { PHPExporter } from '../exporters/php';

export class PageService {
  private reactExporter = new ReactExporter();

  async exportPage(id: string, userId: string, framework: 'react' | 'html' | 'php' = 'react'): Promise<string> {
    const page = await this.getPageById(id, userId);
    if (!page) throw new Error('Page not found');

    if (framework === 'react') {
      return this.reactExporter.export(page.root);
    }

    if (framework === 'html') {
      const exporter = new HTMLExporter();
      return exporter.export(page.root as any);
    }

    if (framework === 'php') {
      const exporter = new PHPExporter();
      return exporter.export(page.root as any);
    }

    throw new Error(`Framework ${framework} not supported yet`);
  }

  async getAllPages(userId: string): Promise<PageData[]> {
    const pages = await Page.find({ userId }).lean();
    return pages.map(p => ({
      id: (p as any)._id.toString(),
      title: p.title,
      slug: p.slug,
      root: p.root,
      theme: p.theme
    })) as PageData[];
  }

  async getPageById(id: string, userId: string): Promise<PageData | null> {
    const page = await Page.findOne({ _id: id, userId }).lean();
    if (!page) return null;
    return {
      id: (page as any)._id.toString(),
      title: page.title,
      slug: page.slug,
      root: page.root,
      theme: page.theme
    } as PageData;
  }

  async createPage(data: Partial<PageData> & { projectId: string; userId: string }): Promise<PageData> {
    // Verificar que el proyecto pertenece al usuario
    const project = await Project.findOne({ _id: data.projectId, userId: data.userId });
    if (!project) throw new Error('Project not found or unauthorized');

    const newPage = new Page({
      title: data.title || 'Untitled Page',
      slug: data.slug || 'untitled-page',
      projectId: data.projectId,
      userId: data.userId,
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

    // Agregar la página al proyecto
    project.pages.push(newPage._id as any);
    await project.save();

    return {
      id: (newPage as any)._id.toString(),
      title: newPage.title,
      slug: newPage.slug,
      root: newPage.root,
      theme: newPage.theme
    } as PageData;
  }

  async updatePage(id: string, userId: string, data: Partial<PageData>): Promise<PageData | null> {
    const updatedPage = await Page.findOneAndUpdate(
      { _id: id, userId },
      { $set: data },
      { new: true, runValidators: true }
    ).lean();

    if (!updatedPage) return null;

    return {
      id: (updatedPage as any)._id.toString(),
      title: updatedPage.title,
      slug: updatedPage.slug,
      root: updatedPage.root,
      theme: updatedPage.theme
    } as PageData;
  }

  async deletePage(id: string, userId: string): Promise<boolean> {
    const page = await Page.findOne({ _id: id, userId });
    if (!page) return false;

    // Eliminar la referencia en el proyecto
    if (page.projectId) {
      await Project.findByIdAndUpdate(page.projectId, {
        $pull: { pages: page._id }
      });
    }

    await Page.findByIdAndDelete(id);
    return true;
  }

  async previewPage(id: string, userId: string): Promise<string> {
    const page = await this.getPageById(id, userId);
    if (!page) throw new Error('Page not found');

    const reactCode = this.reactExporter.export(page.root);
    
    // Simplistic preview: wrap the react code in a basic HTML template
    // In a real app, this might use a server-side renderer or a specialized preview service
    return `
<!DOCTYPE html>
<html>
<head>
  <title>Preview: ${page.title}</title>
  <style>
    body { margin: 0; padding: 0; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel">
    ${reactCode}
  </script>
</body>
</html>`;
  }
}

export const pageService = new PageService();
