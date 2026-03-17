import { PageData } from '@cratweb/schema';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const api = {
  async getPages(): Promise<PageData[]> {
    const response = await fetch(`${API_URL}/pages`);
    if (!response.ok) throw new Error('Failed to fetch pages');
    return response.json();
  },

  async getPage(id: string): Promise<PageData> {
    const response = await fetch(`${API_URL}/pages/${id}`);
    if (!response.ok) throw new Error('Failed to fetch page');
    return response.json();
  },

  async createPage(data: Partial<PageData>): Promise<PageData> {
    const response = await fetch(`${API_URL}/pages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create page');
    return response.json();
  },

  async updatePage(id: string, data: Partial<PageData>): Promise<PageData> {
    const response = await fetch(`${API_URL}/pages/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update page');
    return response.json();
  },

  async deletePage(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/pages/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete page');
  },

  async exportPage(id: string, framework: string = 'react'): Promise<{ code: string }> {
    const response = await fetch(`${API_URL}/pages/${id}/export?framework=${framework}`);
    if (!response.ok) throw new Error('Failed to export page');
    return response.json();
  }
};
