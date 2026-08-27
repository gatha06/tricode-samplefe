import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  SlidersHorizontal,
  ArrowUpDown,
  Zap,
  Leaf,
  Clock,
  Sparkles,
  RefreshCw,
  Share2,
  Calendar,
  Layers
} from 'lucide-react';
import RouteCard from './RouteCard';
import { MOCK_ROUTES, TRANSPORT_MODES } from '../data/mockData';

export default function SearchResults({
  origin,
  destination,
  journeyDate,
  selectedMode,
  setSelectedMode,
  onBackToSearch,
  onSelectRoute,
  savedRoutes = [],
  onToggleSaveRoute
}) {
  const [sortBy, setSortBy] = useState('fastest'); // 'fastest' | 'cheapest' | 'eco' | 'departure'
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [maxTransfers, setMaxTransfers] = useState('all');

  // Filter routes based on selectedMode
  const filteredRoutes = useMemo(() => {
    let list = [...MOCK_ROUTES];

    if (selectedMode && selectedMode !== 'all') {
      list = list.filter((r) => r.modes.includes(selectedMode));
    }

    if (maxTransfers === 'direct') {
      list = list.filter((r) => r.modes.length <= 2);
    }

    // Sorting
    if (sortBy === 'fastest') {
      list.sort((a, b) => a.durationMinutes - b.durationMinutes);
    } else if (sortBy === 'cheapest') {
      list.sort((a, b) => {
        const pA = parseInt(a.price.replace(/[^\d]/g, '')) || 0;
        const pB = parseInt(b.price.replace(/[^\d]/g, '')) || 0;
        return pA - pB;
      });
    }

    return list;
  }, [selectedMode, maxTransfers, sortBy]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <button
              onClick={onBackToSearch}
              className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors shrink-0 mt-0.5"
              aria-label="Back to Search"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full border border-brand-200">
                  Onward Trip
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  {journeyDate || 'Today'}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1 flex items-center gap-2 flex-wrap">
                <span>{origin || 'Trivandrum Central (TVC)'}</span>
                <span className="text-slate-400">→</span>
                <span className="text-brand-600">{destination || 'TinkerSpace Kochi'}</span>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-auto">
            <button
              onClick={onBackToSearch}
              className="text-xs font-bold text-slate-600 hover:text-brand-700 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-all"
            >
              Modify Search
            </button>
          </div>
        </div>

        {/* Quick Mode Filters */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto pb-1">
          {TRANSPORT_MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedMode(m.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedMode === m.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <span>{m.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Filter & Sort Bar */}
      <div className="bg-slate-900 text-white rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Sort By:</span>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <button
              onClick={() => setSortBy('fastest')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                sortBy === 'fastest'
                  ? 'bg-brand-500 text-white font-bold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              Fastest (Speed)
            </button>
            <button
              onClick={() => setSortBy('cheapest')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                sortBy === 'cheapest'
                  ? 'bg-brand-500 text-white font-bold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              Cheapest (₹)
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-slate-300">
          <span>{filteredRoutes.length} options found</span>
          <button
            onClick={() => setMaxTransfers(maxTransfers === 'all' ? 'direct' : 'all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
              maxTransfers === 'direct'
                ? 'bg-emerald-950 text-emerald-300 border-emerald-500'
                : 'border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
          >
            {maxTransfers === 'direct' ? 'Direct Only' : 'Show All Transfers'}
          </button>
        </div>
      </div>

      {/* Route List */}
      <div className="space-y-4">
        {filteredRoutes.length > 0 ? (
          filteredRoutes.map((route) => (
            <RouteCard
              key={route.id}
              route={route}
              onSelectRoute={onSelectRoute}
              isSaved={savedRoutes.includes(route.id)}
              onToggleSave={onToggleSaveRoute}
            />
          ))
        ) : (
          <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">No transit routes found for selected filter</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Try switching your transport mode filter to "All Modes" or removing direct transfer constraints.
            </p>
            <button
              onClick={() => {
                setSelectedMode('all');
                setMaxTransfers('all');
              }}
              className="bg-brand-600 text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
