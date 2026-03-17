import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { pageService } from '../services/page.service';
import { PageNodeSchema } from '@cratweb/schema';
import { z } from 'zod';

const CreatePageSchema = z.object({
  title: z.string().min(3),
  slug: z.string().optional(),
  projectId: z.string(),
  root: PageNodeSchema.optional(),
  theme: z.any().optional(),
});

export class PageController {
  async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user?._id.toString() as string;
      const pages = await pageService.getAllPages(userId);
      res.json(pages);
    } catch (error) {
      next(error);
    }
  }

  async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const userId = req.user?._id.toString() as string;
      const page = await pageService.getPageById(id, userId);
      if (!page) {
        return res.status(404).json({ message: 'Page not found' });
      }
      res.json(page);
    } catch (error) {
      next(error);
    }
  }

  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const validatedData = CreatePageSchema.parse(req.body);
      const userId = req.user?._id.toString() as string;
      const newPage = await pageService.createPage({ ...validatedData, userId });
      res.status(201).json(newPage);
    } catch (error) {
      next(error);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const userId = req.user?._id.toString() as string;
      const updatedPage = await pageService.updatePage(id, userId, req.body);
      if (!updatedPage) {
        return res.status(404).json({ message: 'Page not found' });
      }
      res.json(updatedPage);
    } catch (error) {
      next(error);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const userId = req.user?._id.toString() as string;
      const deleted = await pageService.deletePage(id, userId);
      if (!deleted) {
        return res.status(404).json({ message: 'Page not found' });
      }
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async export(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const userId = req.user?._id.toString() as string;
      const framework = (req.query.framework as string) || 'react';
      const code = await pageService.exportPage(id, userId, framework as any);
      res.json({ code });
    } catch (error) {
      next(error);
    }
  }

  async preview(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const userId = req.user?._id.toString() as string;
      const html = await pageService.previewPage(id, userId);
      res.send(html);
    } catch (error) {
      next(error);
    }
  }
}

export const pageController = new PageController();
