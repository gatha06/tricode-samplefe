import React from 'react';
import {
  Footprints,
  Bike,
  Bus,
  Train,
  Ship
} from 'lucide-react';

export default function MobileModeSelector({ selectedMode, onSelectMode }) {
  const modes = [
    { id: 'all', label: 'ALL MODES', isText: true },
    { id: 'walk', label: 'Walk', icon: Footprints },
    { id: 'two_wheeler', label: 'Bike', icon: Bike },
    { id: 'bus', label: 'Bus', icon: Bus },
    { id: 'train', label: 'Train', icon: Train },
    { id: 'ferry', label: 'Boat', icon: Ship },
  ];

  return (
    <div className="grid grid-cols-3 gap-2.5 sm:gap-3 my-4">
      {modes.map((mode) => {
        const isSelected = selectedMode === mode.id;
        const Icon = mode.icon;

        if (mode.isText) {
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => onSelectMode(mode.id)}
              className={`h-16 rounded-2xl flex flex-col items-center justify-center font-extrabold text-[11px] leading-tight tracking-wide transition-all shadow-[0_4px_16px_rgba(0,102,255,0.15)] active:scale-95 ${
                isSelected
                  ? 'bg-[#0066ff] text-white'
                  : 'bg-[#eaf3fa] hover:bg-[#dfeaf5] text-[#0066ff]'
              }`}
            >
              <span>ALL</span>
              <span>MODES</span>
            </button>
          );
        }

        return (
          <button
            key={mode.id}
            type="button"
            onClick={() => onSelectMode(mode.id)}
            className={`h-16 rounded-2xl flex items-center justify-center transition-all shadow-[0_4px_16px_rgba(0,102,255,0.12)] active:scale-95 ${
              isSelected
                ? 'bg-[#0066ff] text-white ring-2 ring-[#0066ff]/50'
                : 'bg-[#eaf3fa] hover:bg-[#dfeaf5] text-slate-500 hover:text-slate-800'
            }`}
            aria-label={mode.label}
          >
            <Icon className="w-6 h-6 stroke-[1.8]" />
          </button>
        );
      })}
    </div>
  );
}
