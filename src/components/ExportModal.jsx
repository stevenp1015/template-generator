import { useState } from 'react';
import { Download, Image, FileImage, Copy, X, Loader } from 'lucide-react';
import { exportAsPDF, exportAsPNG, exportAsSVG, copyToClipboard } from '../utils/exportUtils';

export const ExportModal = ({ isOpen, onClose, styleOptions }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportFormat, setExportFormat] = useState('pdf');
  const [exportStatus, setExportStatus] = useState(null);

  if (!isOpen) return null;

  const handleExport = async (format) => {
    setIsExporting(true);
    setExportStatus(null);

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
    const filename = `template-${styleOptions?.style || 'design'}-${timestamp}`;

    let result;
    switch (format) {
      case 'pdf':
        result = await exportAsPDF('.template-preview', filename);
        break;
      case 'png':
        result = await exportAsPNG('.template-preview', filename, 3);
        break;
      case 'svg':
        result = await exportAsSVG('.template-preview', filename);
        break;
      case 'clipboard':
        result = await copyToClipboard('.template-preview');
        break;
      default:
        result = { success: false, error: 'Unknown format' };
    }

    setIsExporting(false);

    if (result.success) {
      setExportStatus({
        type: 'success',
        message: format === 'clipboard'
          ? 'Copied to clipboard!'
          : `Exported as ${format.toUpperCase()} successfully!`
      });

      if (format !== 'clipboard') {
        setTimeout(() => {
          onClose();
        }, 1500);
      }
    } else {
      setExportStatus({
        type: 'error',
        message: result.error || 'Export failed'
      });
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Export Template</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            disabled={isExporting}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 mb-6">
          {/* PDF Export */}
          <button
            onClick={() => handleExport('pdf')}
            disabled={isExporting}
            className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <div className="p-3 bg-red-100 rounded-lg group-hover:bg-red-200 transition-colors">
              <Download className="w-6 h-6 text-red-600" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-gray-800">Export as PDF</h3>
              <p className="text-sm text-gray-500">High-quality vector PDF document</p>
            </div>
          </button>

          {/* PNG Export */}
          <button
            onClick={() => handleExport('png')}
            disabled={isExporting}
            className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <div className="p-3 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
              <Image className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-gray-800">Export as PNG</h3>
              <p className="text-sm text-gray-500">High-resolution raster image</p>
            </div>
          </button>

          {/* SVG Export */}
          <button
            onClick={() => handleExport('svg')}
            disabled={isExporting}
            className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <div className="p-3 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
              <FileImage className="w-6 h-6 text-purple-600" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-gray-800">Export as SVG</h3>
              <p className="text-sm text-gray-500">Scalable vector graphic</p>
            </div>
          </button>

          {/* Copy to Clipboard */}
          <button
            onClick={() => handleExport('clipboard')}
            disabled={isExporting}
            className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
              <Copy className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-gray-800">Copy to Clipboard</h3>
              <p className="text-sm text-gray-500">Copy as image for quick sharing</p>
            </div>
          </button>
        </div>

        {/* Status Messages */}
        {isExporting && (
          <div className="flex items-center justify-center gap-2 p-3 bg-blue-50 rounded-lg">
            <Loader className="w-5 h-5 animate-spin text-blue-600" />
            <span className="text-blue-800 font-medium">Exporting...</span>
          </div>
        )}

        {exportStatus && (
          <div
            className={`p-3 rounded-lg ${
              exportStatus.type === 'success'
                ? 'bg-green-50 text-green-800'
                : 'bg-red-50 text-red-800'
            }`}
          >
            <p className="font-medium">{exportStatus.message}</p>
          </div>
        )}
      </div>
    </div>
  );
};
