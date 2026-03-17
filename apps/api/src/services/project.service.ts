import { ProjectData } from '@cratweb/schema';
import { Project } from '../models/project.model';

export class ProjectService {
  async getAllProjects(userId: string): Promise<ProjectData[]> {
    const projects = await Project.find({ userId }).populate('pages').lean();
    return projects.map(p => ({
      id: (p as any)._id.toString(),
      name: p.name,
      pages: (p.pages as any).map((page: any) => ({
        id: page._id.toString(),
        title: page.title,
        slug: page.slug,
        root: page.root,
        theme: page.theme
      })),
      createdAt: (p as any).createdAt.toISOString(),
      updatedAt: (p as any).updatedAt.toISOString()
    })) as ProjectData[];
  }

  async getProjectById(id: string, userId: string): Promise<ProjectData | null> {
    const project = await Project.findOne({ _id: id, userId }).populate('pages').lean();
    if (!project) return null;

    return {
      id: (project as any)._id.toString(),
      name: project.name,
      pages: (project.pages as any).map((page: any) => ({
        id: page._id.toString(),
        title: page.title,
        slug: page.slug,
        root: page.root,
        theme: page.theme
      })),
      createdAt: (project as any).createdAt.toISOString(),
      updatedAt: (project as any).updatedAt.toISOString()
    } as ProjectData;
  }

  async createProject(name: string, userId: string): Promise<ProjectData> {
    const project = new Project({
      name,
      userId,
      pages: []
    });

    await project.save();
    return {
      id: (project as any)._id.toString(),
      name: project.name,
      pages: [],
      createdAt: (project as any).createdAt.toISOString(),
      updatedAt: (project as any).updatedAt.toISOString()
    } as ProjectData;
  }

  async updateProject(id: string, userId: string, data: Partial<ProjectData>): Promise<ProjectData | null> {
    const project = await Project.findOneAndUpdate(
      { _id: id, userId },
      { $set: { name: data.name } },
      { new: true, runValidators: true }
    ).populate('pages').lean();

    if (!project) return null;

    return {
      id: (project as any)._id.toString(),
      name: project.name,
      pages: (project.pages as any).map((page: any) => ({
        id: page._id.toString(),
        title: page.title,
        slug: page.slug,
        root: page.root,
        theme: page.theme
      })),
      createdAt: (project as any).createdAt.toISOString(),
      updatedAt: (project as any).updatedAt.toISOString()
    } as ProjectData;
  }

  async deleteProject(id: string, userId: string): Promise<boolean> {
    const result = await Project.findOneAndDelete({ _id: id, userId });
    return result !== null;
  }
}

export const projectService = new ProjectService();
