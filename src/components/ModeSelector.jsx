import React from 'react';
import {
  Layers,
  Footprints,
  Bike,
  Bus,
  Train,
  Ship,
  Sparkles
} from 'lucide-react';
import { TRANSPORT_MODES } from '../data/mockData';

export default function ModeSelector({ selectedMode, onSelectMode }) {
  const getIcon = (id) => {
    switch (id) {
      case 'walk': return Footprints;
      case 'two_wheeler': return Bike;
      case 'bus': return Bus;
      case 'train': return Train;
      case 'ferry': return Ship;
      case 'all':
      default: return Layers;
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-brand-600" />
          <span>Preferred Transport Mode</span>
        </label>
        <span className="text-xs text-brand-600 font-medium hidden sm:inline">
          Multi-modal enabled
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {TRANSPORT_MODES.map((mode) => {
          const Icon = getIcon(mode.id);
          const isSelected = selectedMode === mode.id;

          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => onSelectMode(mode.id)}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all text-center relative overflow-hidden group ${
                isSelected
                  ? 'bg-gradient-to-b from-brand-600 to-brand-700 text-white border-brand-600 shadow-md shadow-brand-500/30 scale-[1.02]'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              {isSelected && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-white animate-ping opacity-75" />
              )}
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center mb-1.5 transition-transform group-hover:scale-110 ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-600 group-hover:bg-brand-50 group-hover:text-brand-600'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-semibold leading-tight line-clamp-1 ${
                isSelected ? 'text-white' : 'text-slate-800'
              }`}>
                {mode.name}
              </span>
              <span className={`text-[10px] leading-tight opacity-75 font-malayalam ${
                isSelected ? 'text-emerald-100' : 'text-slate-400'
              }`}>
                {mode.malayalam}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
