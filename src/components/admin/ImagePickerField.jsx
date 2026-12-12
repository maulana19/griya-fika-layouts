import React, { useState } from 'react';
import { Upload, Link2, Grid, Loader2, Image as ImageIcon } from 'lucide-react';
import { compressImageFile, builtinAssetOptions } from '../../utils/imageHelper';

export default function ImagePickerField({ value, onChange, label = 'Gambar', lang = 'id' }) {
  const [mode, setMode] = useState('url'); // 'url' | 'upload' | 'library'
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const dataUrl = await compressImageFile(file);
      onChange(dataUrl);
    } catch (err) {
      setError(lang === 'en' ? 'Failed to process image file.' : 'Gagal memproses file gambar.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
          {label} *
        </label>

        <div className="inline-flex rounded-lg bg-gray-100 p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`px-2.5 py-1 rounded-md flex items-center gap-1 transition-all ${
              mode === 'upload' ? 'bg-white text-black shadow-xs' : 'text-gray-500 hover:text-black'
            }`}
          >
            <Upload className="w-3 h-3" />
            <span>Upload</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('library')}
            className={`px-2.5 py-1 rounded-md flex items-center gap-1 transition-all ${
              mode === 'library' ? 'bg-white text-black shadow-xs' : 'text-gray-500 hover:text-black'
            }`}
          >
            <Grid className="w-3 h-3" />
            <span>{lang === 'en' ? 'Assets' : 'Aset'}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`px-2.5 py-1 rounded-md flex items-center gap-1 transition-all ${
              mode === 'url' ? 'bg-white text-black shadow-xs' : 'text-gray-500 hover:text-black'
            }`}
          >
            <Link2 className="w-3 h-3" />
            <span>URL</span>
          </button>
        </div>
      </div>

      {/* Preview & Control */}
      <div className="flex flex-col sm:flex-row gap-3 items-start">
        <div className="w-24 h-24 rounded-xl border border-gray-200 bg-gray-50 overflow-hidden shrink-0 flex items-center justify-center">
          {value ? (
            <img src={value} alt="Preview" className="w-full h-full object-cover" />
          ) : (
            <ImageIcon className="w-6 h-6 text-gray-300" />
          )}
        </div>

        <div className="flex-1 w-full">
          {mode === 'url' && (
            <input
              type="text"
              required
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="/images/Untitled-design-38.webp atau https://..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
            />
          )}

          {mode === 'upload' && (
            <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors px-4 text-center">
              {uploading ? (
                <span className="flex items-center gap-2 text-xs text-gray-600 font-medium">
                  <Loader2 className="w-4 h-4 animate-spin text-fika-green" />
                  <span>{lang === 'en' ? 'Processing image...' : 'Memproses gambar...'}</span>
                </span>
              ) : (
                <>
                  <Upload className="w-5 h-5 text-gray-400 mb-1" />
                  <span className="text-xs font-semibold text-gray-700">
                    {lang === 'en' ? 'Click to upload photo from device' : 'Klik untuk unggah foto dari perangkat'}
                  </span>
                  <span className="text-[11px] text-gray-400">PNG, JPG, WEBP (auto-optimized)</span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          )}

          {mode === 'library' && (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-36 overflow-y-auto p-2 border border-gray-200 rounded-xl bg-gray-50">
              {builtinAssetOptions.map((asset) => {
                const isSelected = value === asset.src;
                return (
                  <button
                    key={asset.src}
                    type="button"
                    onClick={() => onChange(asset.src)}
                    title={asset.label}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      isSelected ? 'border-fika-accent ring-2 ring-fika-accent/40' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img src={asset.src} alt={asset.label} className="w-full h-full object-cover" />
                  </button>
                );
              })}
            </div>
          )}

          {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>
      </div>
    </div>
  );
}
