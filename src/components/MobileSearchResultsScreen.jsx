import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  SlidersHorizontal,
  Clock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Train,
  Bus,
  Footprints,
  Bike,
  Ship,
  Sparkles
} from 'lucide-react';
import { MOCK_ROUTE_RESULTS } from '../data/mockData';

export default function MobileSearchResultsScreen({
  fromLocation = 'Trivandrum',
  toLocation = 'Tinker Space Kochi',
  journeyDate = 'Tue, 25 Aug',
  onBack,
  onSelectRoute
}) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState('fastest'); // 'fastest' | 'cheapest'

  const renderStepIcon = (mode, key) => {
    switch (mode) {
      case 'train':
        return (
          <div key={key} className="flex items-center gap-1.5">
            <Train className="w-5 h-5 text-slate-800" />
            <span className="text-slate-400 font-bold tracking-widest text-[10px]">•••</span>
          </div>
        );
      case 'bus':
        return (
          <div key={key} className="flex items-center gap-1.5">
            <Bus className="w-5 h-5 text-slate-800" />
            <span className="text-slate-400 font-bold tracking-widest text-[10px]">•••</span>
          </div>
        );
      case 'walk':
        return (
          <div key={key} className="flex items-center gap-1.5">
            <Footprints className="w-5 h-5 text-slate-800" />
          </div>
        );
      case 'two_wheeler':
      case 'bike':
        return (
          <div key={key} className="flex items-center gap-1.5">
            <Bike className="w-5 h-5 text-slate-800" />
            <span className="text-slate-400 font-bold tracking-widest text-[10px]">•••</span>
          </div>
        );
      case 'ferry':
        return (
          <div key={key} className="flex items-center gap-1.5">
            <Ship className="w-5 h-5 text-slate-800" />
            <span className="text-slate-400 font-bold tracking-widest text-[10px]">•••</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full pb-10">
      {/* 1. Mint Green Onward Trip Banner */}
      <div className="bg-[#e6f9ed] px-4 py-3 border-b border-emerald-100 flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-1 text-slate-700 hover:text-slate-900 transition-colors"
          aria-label="Back to search"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <span className="block text-[11px] text-slate-600 font-medium leading-none mb-0.5">
            Onward Trip
          </span>
          <h2 className="text-sm font-bold text-slate-900 leading-tight">
            {fromLocation} to {toLocation}
          </h2>
        </div>
      </div>

      {/* 2. Blue Date Navigation Bar */}
      <div className="bg-[#0066ff] text-white px-4 py-2 flex items-center justify-between text-xs font-semibold select-none shadow-xs">
        <button
          type="button"
          className="flex items-center gap-0.5 hover:text-blue-200 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <div className="flex items-center gap-1.5 font-bold">
          <Calendar className="w-3.5 h-3.5" />
          <span>{journeyDate}</span>
        </div>

        <button
          type="button"
          className="flex items-center gap-0.5 hover:text-blue-200 transition-colors"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* 3. Filter & Sort Bar */}
      <div className="bg-white border-b border-slate-200 grid grid-cols-2 divide-x divide-slate-200 text-xs font-medium text-slate-700">
        <button
          type="button"
          onClick={() => setFilterOpen(!filterOpen)}
          className="py-2.5 px-4 flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-slate-600" />
          <span className="font-bold tracking-wider text-[11px]">FILTER</span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </button>

        <button
          type="button"
          onClick={() => setSortOpen(!sortOpen)}
          className="py-2.5 px-4 flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors"
        >
          <Clock className="w-3.5 h-3.5 text-slate-600" />
          <span>Leave/Arrive</span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </button>
      </div>

      {/* Filter / Sort Drawer (if opened) */}
      {filterOpen && (
        <div className="bg-slate-50 border-b border-slate-200 p-3 text-xs space-y-2 animate-in fade-in duration-150">
          <div className="font-bold text-slate-600 text-[11px] uppercase">Filter by Mode</div>
          <div className="flex gap-2">
            <span className="px-2.5 py-1 bg-white rounded-lg border border-slate-200 text-slate-800 font-semibold cursor-pointer">All Transits</span>
            <span className="px-2.5 py-1 bg-white rounded-lg border border-slate-200 text-slate-600 cursor-pointer">Train Primary</span>
            <span className="px-2.5 py-1 bg-white rounded-lg border border-slate-200 text-slate-600 cursor-pointer">Bus Primary</span>
          </div>
        </div>
      )}

      {/* 4. Route Results Cards List (Figma Image 5) */}
      <div className="p-3.5 space-y-3">
        {MOCK_ROUTE_RESULTS.map((res) => (
          <div
            key={res.id}
            onClick={() => onSelectRoute(res)}
            className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all cursor-pointer flex items-center gap-4 group active:scale-[0.99]"
          >
            {/* Left Column: Big Bold Duration */}
            <div className="w-16 shrink-0 text-left border-r border-slate-100 pr-2">
              <span className="block text-2xl font-black text-slate-900 leading-none">
                {res.hours}
              </span>
              <span className="block text-sm font-bold text-slate-700 leading-none mt-1">
                {res.minutes}
              </span>
            </div>

            {/* Right Column: Time range, Dotted Icons, Route Stops */}
            <div className="flex-1 min-w-0 space-y-1.5">
              {/* Departure - Arrival time */}
              <div className="text-xs font-semibold text-slate-800 leading-tight">
                {res.timeRange}
              </div>

              {/* Transit Icons with Dotted Connectors */}
              <div className="flex items-center gap-1.5 py-0.5 overflow-x-auto no-scrollbar">
                {res.steps.map((mode, idx) => (
                  <React.Fragment key={idx}>
                    {renderStepIcon(mode, idx)}
                  </React.Fragment>
                ))}
              </div>

              {/* Intermediate Stops summary */}
              <div className="text-[11px] text-slate-500 font-normal truncate leading-tight">
                {res.stops}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
