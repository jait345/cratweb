'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { api } from '../../../lib/api';
import { PageData } from '@cratweb/schema';
import { ComponentRenderer } from '../../../components/editor/ComponentRenderer';
import { Loader2 } from 'lucide-react';

export default function PreviewPage() {
  const { id } = useParams();
  const [pageData, setPageData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadPage(id as string);
    }
  }, [id]);

  const loadPage = async (pageId: string) => {
    try {
      const data = await api.getPage(pageId);
      setPageData(data);
    } catch (error) {
      console.error('Error loading preview:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-white">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-500 font-medium animate-pulse">Cargando vista previa...</p>
      </div>
    );
  }

  if (!pageData) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-white text-slate-500">
        No se pudo cargar la página.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <style dangerouslySetInnerHTML={{ __html: pageData.customCSS || '' }} />
      <ComponentRenderer node={pageData.root} preview={true} />
    </div>
  );
}
