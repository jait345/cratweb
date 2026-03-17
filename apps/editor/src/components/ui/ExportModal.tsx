import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { api } from '../../lib/api';
import { Copy, Check, Download, FileCode } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  pageId: string;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, pageId }) => {
  const [code, setCode] = useState('');
  const [framework, setFramework] = useState('react');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen && pageId) {
      handleExport();
    }
  }, [isOpen, pageId, framework]);

  const handleExport = async () => {
    setLoading(true);
    try {
      const result = await api.exportPage(pageId, framework);
      setCode(result.code);
    } catch (error) {
      console.error('Export error:', error);
      setCode('// Error al generar el código');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadCode = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const extensions: Record<string, string> = {
      react: 'tsx',
      html: 'html',
      php: 'php'
    };
    a.download = `ExportedPage.${extensions[framework] || 'txt'}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Exportar Proyecto">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {['react', 'html', 'php'].map((f) => (
              <button
                key={f}
                onClick={() => setFramework(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  framework === f 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors"
            >
              {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
              {copied ? 'Copiado' : 'Copiar'}
            </button>
            <button
              onClick={downloadCode}
              className="flex items-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-sm transition-colors"
            >
              <Download size={16} />
              Descargar
            </button>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute right-4 top-4 text-gray-500 opacity-50">
            <FileCode size={24} />
          </div>
          <pre className="bg-gray-900 text-gray-100 p-6 rounded-xl overflow-x-auto text-sm font-mono min-h-[400px]">
            {loading ? (
              <div className="flex items-center justify-center h-full pt-20">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
              </div>
            ) : (
              <code>{code}</code>
            )}
          </pre>
        </div>
      </div>
    </Modal>
  );
};
