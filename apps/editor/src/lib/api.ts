import { PageData } from '@cratweb/schema';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const getHeaders = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
};

export const api = {
  async login(email: string, password: string): Promise<{ token: string; user: any }> {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error al iniciar sesión');
    }
    const data = await response.json();
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', data.token);
    }
    return data;
  },

  async register(userData: any): Promise<{ token: string; user: any }> {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error al registrarse');
    }
    const data = await response.json();
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', data.token);
    }
    return data;
  },

  async getPages(): Promise<PageData[]> {
    const response = await fetch(`${API_URL}/pages`, { headers: getHeaders() });
    if (response.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
    if (!response.ok) throw new Error('Error al obtener las páginas');
    return response.json();
  },

  async getPage(id: string): Promise<PageData> {
    const response = await fetch(`${API_URL}/pages/${id}`, { headers: getHeaders() });
    if (!response.ok) throw new Error('Error al obtener la página');
    return response.json();
  },

  async createPage(data: Partial<PageData>): Promise<PageData> {
    const response = await fetch(`${API_URL}/pages`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Error al crear la página');
    return response.json();
  },

  async updatePage(id: string, data: Partial<PageData>): Promise<PageData> {
    const response = await fetch(`${API_URL}/pages/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Error al actualizar la página');
    return response.json();
  },

  async deletePage(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/pages/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    if (!response.ok) throw new Error('Error al eliminar la página');
  },

  async exportPage(id: string, framework: string = 'react'): Promise<{ code: string }> {
    const response = await fetch(`${API_URL}/pages/${id}/export?framework=${framework}`, {
      headers: getHeaders(),
    });
    if (!response.ok) throw new Error('Error al exportar la página');
    return response.json();
  },

  // Asset Management
  async getAssetsByProject(projectId: string): Promise<any[]> {
    const response = await fetch(`${API_URL}/assets/project/${projectId}`, {
      headers: getHeaders(),
    });
    if (!response.ok) throw new Error('Error al obtener los assets');
    return response.json();
  },

  async uploadAsset(projectId: string, file: File): Promise<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('projectId', projectId);

    const response = await fetch(`${API_URL}/assets/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: formData
    });

    if (!response.ok) throw new Error('Error al subir el archivo');
    return response.json();
  },

  async deleteAsset(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/assets/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    if (!response.ok) throw new Error('Error al eliminar el asset');
  }
};
