'use client';

import { useEffect, useState } from 'react';
import { Search, Sprout, Loader2, Filter } from 'lucide-react';
import CropCard from '@/components/crops/CropCard';
import type { CropWithRelations } from '@/types';

const SEASON_FILTERS = ['All', 'Rabi (Winter)', 'Kharif (Summer)'];

// Which crops belong to which season (by nameEn)
const KHARIF = ['Rice', 'Cotton', 'Sugarcane', 'Maize', 'Sunflower', 'Tomato'];

export default function CropsPage() {
  const [crops, setCrops] = useState<CropWithRelations[]>([]);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [season, setSeason] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/crops${debouncedSearch ? `?search=${encodeURIComponent(debouncedSearch)}` : ''}`)
      .then(r => r.json())
      .then(data => Array.isArray(data) ? setCrops(data) : setError(data.error || 'Failed to load.'))
      .catch(() => setError('Network error. Please refresh.'))
      .finally(() => setLoading(false));
  }, [debouncedSearch]);

  const filtered = crops.filter(c => {
    if (season === 'All') return true;
    if (season === 'Kharif (Summer)') return KHARIF.includes(c.nameEn);
    return !KHARIF.includes(c.nameEn); // Rabi
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-1">
          <Sprout className="text-green-700" />
          Crop Database / فصلوں کا ڈیٹا
        </h1>
        <p className="text-gray-500 text-sm">
          12 major crops of Punjab &amp; Sindh — fertilizer schedules, disease guides, market rates
        </p>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search crops... فصل تلاش کریں"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
          />
        </div>

        {/* Season filter chips */}
        <div className="flex items-center gap-2">
          <Filter size={15} className="text-gray-400 shrink-0" />
          {SEASON_FILTERS.map(s => (
            <button
              key={s}
              onClick={() => setSeason(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                season === s
                  ? 'bg-green-700 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      {!loading && !error && (
        <p className="text-xs text-gray-400 mb-4">
          Showing {filtered.length} crop{filtered.length !== 1 ? 's' : ''}
          {season !== 'All' ? ` · ${season}` : ''}
          {debouncedSearch ? ` · "${debouncedSearch}"` : ''}
        </p>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 text-red-700 border border-red-100 rounded-xl p-4 text-sm mb-6">{error}</div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20 gap-3 text-gray-400">
          <Loader2 size={24} className="animate-spin" />
          <span>Loading crops...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <Sprout size={40} className="mx-auto mb-3 opacity-30" />
          <p className="font-medium">No crops found</p>
          <p className="text-sm mt-1">Try adjusting your search or filter</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(crop => (
            <CropCard key={crop.id} crop={crop} />
          ))}
        </div>
      )}
    </div>
  );
}
