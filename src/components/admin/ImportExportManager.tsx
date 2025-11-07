import { useState } from 'react';
import { Download, Upload, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import { exportAdminData, importAdminData, downloadJSON, readJSONFile, ImportResult } from '../../lib/importExport';

export default function ImportExportManager() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [error, setError] = useState<string>('');
  const [showResult, setShowResult] = useState(false);

  const handleExport = async () => {
    try {
      setIsLoading(true);
      setError('');
      const data = await exportAdminData();
      const filename = `admin-export-${new Date().toISOString().split('T')[0]}.json`;
      downloadJSON(data, filename);
      setShowResult(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Export failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsLoading(true);
      setError('');
      const data = await readJSONFile(file);
      const importResult = await importAdminData(data);
      setResult(importResult);
      setShowResult(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Import failed');
      setShowResult(false);
    } finally {
      setIsLoading(false);
      e.target.value = '';
    }
  };

  const totalImported = result ? Object.values(result.imported).reduce((a, b) => a + b, 0) : 0;
  const totalSkipped = result ? Object.values(result.skipped).reduce((a, b) => a + b, 0) : 0;

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          Export and import admin configurations. The system will automatically skip duplicates and conflicts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={handleExport}
          disabled={isLoading}
          className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
        >
          {isLoading ? <Loader size={20} className="mr-2 animate-spin" /> : <Download size={20} className="mr-2" />}
          {isLoading ? 'Exporting...' : 'Export Admin Data'}
        </button>

        <label className="flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors cursor-pointer">
          {isLoading ? <Loader size={20} className="mr-2 animate-spin" /> : <Upload size={20} className="mr-2" />}
          {isLoading ? 'Importing...' : 'Import Admin Data'}
          <input
            type="file"
            accept=".json"
            onChange={handleImportFile}
            disabled={isLoading}
            className="hidden"
          />
        </label>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
          <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-red-700">
            <p className="font-semibold">Error</p>
            <p>{error}</p>
          </div>
        </div>
      )}

      {showResult && result && (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex gap-2 mb-4">
            {totalImported > 0 && (
              <div className="flex items-center gap-2 bg-green-50 px-3 py-2 rounded-lg">
                <CheckCircle size={18} className="text-green-600" />
                <span className="text-sm text-green-700"><strong>{totalImported}</strong> imported</span>
              </div>
            )}
            {totalSkipped > 0 && (
              <div className="flex items-center gap-2 bg-yellow-50 px-3 py-2 rounded-lg">
                <AlertCircle size={18} className="text-yellow-600" />
                <span className="text-sm text-yellow-700"><strong>{totalSkipped}</strong> skipped</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-gray-600">Banners</p>
              <p className="font-semibold text-gray-900">{result.imported.banners} / {result.skipped.banners}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-gray-600">Categories</p>
              <p className="font-semibold text-gray-900">{result.imported.categories} / {result.skipped.categories}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-gray-600">Services</p>
              <p className="font-semibold text-gray-900">{result.imported.services} / {result.skipped.services}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-gray-600">Add-ons</p>
              <p className="font-semibold text-gray-900">{result.imported.addons} / {result.skipped.addons}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-gray-600">Form Fields</p>
              <p className="font-semibold text-gray-900">{result.imported.formFields} / {result.skipped.formFields}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-gray-600">Bookings</p>
              <p className="font-semibold text-gray-900">{result.imported.bookings} / {result.skipped.bookings}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-gray-600">Contacts</p>
              <p className="font-semibold text-gray-900">{result.imported.contacts} / {result.skipped.contacts}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-gray-600">Pages</p>
              <p className="font-semibold text-gray-900">{result.imported.staticPages} / {result.skipped.staticPages}</p>
            </div>
          </div>

          {result.errors.length > 0 && (
            <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm font-semibold text-red-700 mb-2">Import Errors:</p>
              <ul className="text-xs text-red-600 space-y-1 max-h-48 overflow-y-auto">
                {result.errors.map((error, idx) => (
                  <li key={idx}>• {error}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
