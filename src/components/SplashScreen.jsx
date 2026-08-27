import React from 'react';
import TricodeLogo from './TricodeLogo';

export default function SplashScreen({ onStart }) {
  return (
    <div
      onClick={onStart}
      className="w-full min-h-screen bg-[#0066ff] flex flex-col items-center justify-center cursor-pointer p-6 relative overflow-hidden select-none animate-in fade-in duration-300 active:opacity-95"
    >
      {/* Centered Large Airplane & Malayalam Logo (Figma Image 1) */}
      <div className="transform scale-125 sm:scale-150 transition-transform duration-300 hover:scale-130 flex items-center justify-center">
        <TricodeLogo isLarge={true} light={true} />
      </div>

      <div className="absolute bottom-10 text-center">
        <span className="text-xs font-medium text-white/80 animate-pulse tracking-wide">
          Tap anywhere to continue
        </span>
      </div>
    </div>
  );
}
