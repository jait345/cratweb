import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { projectService } from '../services/project.service';
import { z } from 'zod';

const CreateProjectSchema = z.object({
  name: z.string().min(3),
});

export class ProjectController {
  async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user?._id.toString() as string;
      const projects = await projectService.getAllProjects(userId);
      res.json(projects);
    } catch (error) {
      next(error);
    }
  }

  async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const userId = req.user?._id.toString() as string;
      const project = await projectService.getProjectById(id, userId);
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }
      res.json(project);
    } catch (error) {
      next(error);
    }
  }

  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { name } = CreateProjectSchema.parse(req.body);
      const userId = req.user?._id.toString() as string;
      const newProject = await projectService.createProject(name, userId);
      res.status(201).json(newProject);
    } catch (error) {
      next(error);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const userId = req.user?._id.toString() as string;
      const updatedProject = await projectService.updateProject(id, userId, req.body);
      if (!updatedProject) {
        return res.status(404).json({ message: 'Project not found' });
      }
      res.json(updatedProject);
    } catch (error) {
      next(error);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const userId = req.user?._id.toString() as string;
      const deleted = await projectService.deleteProject(id, userId);
      if (!deleted) {
        return res.status(404).json({ message: 'Project not found' });
      }
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export const projectController = new ProjectController();
