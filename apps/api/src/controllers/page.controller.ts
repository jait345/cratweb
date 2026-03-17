import { Request, Response, NextFunction } from 'express';
import { pageService } from '../services/page.service';
import { PageNodeSchema } from '@cratweb/schema';
import { z } from 'zod';

const CreatePageSchema = z.object({
  title: z.string().min(3),
  slug: z.string().optional(),
  root: PageNodeSchema.optional(),
  theme: z.any().optional(),
});

export class PageController {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const pages = await pageService.getAllPages();
      res.json(pages);
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;
      const page = await pageService.getPageById(id);
      if (!page) {
        return res.status(404).json({ message: 'Page not found' });
      }
      res.json(page);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = CreatePageSchema.parse(req.body);
      const newPage = await pageService.createPage(validatedData);
      res.status(201).json(newPage);
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;
      const updatedPage = await pageService.updatePage(id, req.body);
      if (!updatedPage) {
        return res.status(404).json({ message: 'Page not found' });
      }
      res.json(updatedPage);
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;
      const deleted = await pageService.deletePage(id);
      if (!deleted) {
        return res.status(404).json({ message: 'Page not found' });
      }
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async export(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const framework = (req.query.framework as string) || 'react';
      const code = await pageService.exportPage(id, framework as any);
      res.json({ code });
    } catch (error) {
      next(error);
    }
  }
}

export const pageController = new PageController();
