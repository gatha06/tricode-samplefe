import React, { useState } from 'react';
import HeroIllustration from './HeroIllustration';
import MobileModeSelector from './MobileModeSelector';
import {
  ArrowUpDown,
  Calendar,
  Users,
  Check,
  MapPin,
  ChevronDown
} from 'lucide-react';
import { POPULAR_LOCATIONS } from '../data/mockData';

export default function MobileSearchScreen({
  fromLocation,
  setFromLocation,
  toLocation,
  setToLocation,
  journeyDate,
  setJourneyDate,
  isCarpoolingOn,
  setIsCarpoolingOn,
  carpoolName,
  setCarpoolName,
  carpoolContact,
  setCarpoolContact,
  carpoolDetails,
  setCarpoolDetails,
  selectedMode,
  setSelectedMode,
  onSearchRoute,
  onOpenDatePicker
}) {
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  const handleSwap = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
  };

  return (
    <div className="w-full pb-8">
      {/* Top Multi-modal Illustration */}
      <HeroIllustration />

      {/* Main Search Form Card */}
      <div className="px-4 py-5 space-y-3.5 bg-white">
        {/* 1. From & To Route Card */}
        <div className="bg-[#e5eff7] rounded-2xl p-4 relative border border-[#d6e4f0]">
          {/* FROM field */}
          <div
            onClick={() => setShowFromPicker(!showFromPicker)}
            className="cursor-pointer group"
          >
            <span className="block text-[11px] text-slate-500 font-medium leading-none mb-1">
              from
            </span>
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 text-sm sm:text-base">
                {fromLocation}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700" />
            </div>
          </div>

          {/* Quick Dropdown for FROM */}
          {showFromPicker && (
            <div className="absolute z-20 top-12 left-2 right-2 bg-white rounded-xl shadow-xl border border-slate-200 p-2 max-h-48 overflow-y-auto">
              <div className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1">Select Origin</div>
              {POPULAR_LOCATIONS.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFromLocation(loc);
                    setShowFromPicker(false);
                  }}
                  className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-emerald-50 text-xs font-semibold text-slate-800 flex items-center justify-between"
                >
                  <span>{loc}</span>
                  {fromLocation === loc && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                </button>
              ))}
            </div>
          )}

          {/* Horizontal Line with Green Swap Button */}
          <div className="relative my-2.5">
            <div className="border-t border-slate-300" />
            <button
              type="button"
              onClick={handleSwap}
              aria-label="Swap Locations"
              className="absolute right-6 -top-4 w-8 h-8 rounded-full bg-[#00875a] hover:bg-[#00704a] text-white flex items-center justify-center shadow-md transition-transform active:rotate-180 duration-200"
            >
              <ArrowUpDown className="w-4 h-4" />
            </button>
          </div>

          {/* TO field */}
          <div
            onClick={() => setShowToPicker(!showToPicker)}
            className="cursor-pointer group pt-1"
          >
            <span className="block text-[11px] text-slate-500 font-medium leading-none mb-1">
              to
            </span>
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 text-sm sm:text-base">
                {toLocation}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700" />
            </div>
          </div>

          {/* Quick Dropdown for TO */}
          {showToPicker && (
            <div className="absolute z-20 top-28 left-2 right-2 bg-white rounded-xl shadow-xl border border-slate-200 p-2 max-h-48 overflow-y-auto">
              <div className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1">Select Destination</div>
              {POPULAR_LOCATIONS.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setToLocation(loc);
                    setShowToPicker(false);
                  }}
                  className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-rose-50 text-xs font-semibold text-slate-800 flex items-center justify-between"
                >
                  <span>{loc}</span>
                  {toLocation === loc && <Check className="w-3.5 h-3.5 text-rose-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 2. Journey Date Card */}
        <div className="bg-[#e5eff7] rounded-2xl p-4 flex items-center justify-between border border-[#d6e4f0]">
          <div>
            <span className="block text-[11px] text-slate-500 font-medium leading-none mb-1">
              Journey Date
            </span>
            <span className="font-bold text-slate-900 text-sm sm:text-base">
              {journeyDate}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenDatePicker}
            className="text-[#00875a] hover:text-[#00704a] text-xs font-semibold transition-colors"
          >
            Select Date
          </button>
        </div>

        {/* 3. Carpooling Toggle & Expanded Details Card */}
        <div className="bg-[#e5eff7] rounded-2xl p-4 border border-[#d6e4f0] transition-all duration-300">
          {/* Top Row: Carpooling Label & Toggle Switch */}
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900 text-sm">
              Carpooling
            </span>

            {/* Toggle Switch */}
            <button
              type="button"
              onClick={() => setIsCarpoolingOn(!isCarpoolingOn)}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ease-in-out ${
                isCarpoolingOn ? 'bg-[#00875a]' : 'bg-slate-300'
              }`}
              aria-label="Toggle Carpooling"
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                  isCarpoolingOn ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Expanded State (Figma Image 3) */}
          {isCarpoolingOn && (
            <div className="mt-3 pt-3 border-t border-slate-300/80 space-y-2.5 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-500 font-medium leading-none mb-1">
                    name
                  </label>
                  <input
                    type="text"
                    value={carpoolName}
                    onChange={(e) => setCarpoolName(e.target.value)}
                    placeholder="Catherine"
                    className="w-full bg-transparent font-bold text-slate-900 text-sm outline-none border-b border-slate-300 focus:border-[#00875a] pb-0.5"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-medium leading-none mb-1">
                    contact
                  </label>
                  <input
                    type="text"
                    value={carpoolContact}
                    onChange={(e) => setCarpoolContact(e.target.value)}
                    placeholder="987654321"
                    className="w-full bg-transparent font-bold text-slate-900 text-sm outline-none border-b border-slate-300 focus:border-[#00875a] pb-0.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 font-medium leading-none mb-1">
                  additional deatils
                </label>
                <input
                  type="text"
                  value={carpoolDetails}
                  onChange={(e) => setCarpoolDetails(e.target.value)}
                  placeholder="Need a ride from Kochi"
                  className="w-full bg-transparent font-bold text-slate-900 text-sm outline-none border-b border-slate-300 focus:border-[#00875a] pb-0.5"
                />
              </div>
            </div>
          )}
        </div>

        {/* 4. Transport Mode 6-Squircle Grid */}
        <MobileModeSelector
          selectedMode={selectedMode}
          onSelectMode={setSelectedMode}
        />

        {/* 5. Primary Search Route Button */}
        <button
          type="button"
          onClick={onSearchRoute}
          className="w-full bg-[#0066ff] hover:bg-[#0052cc] text-white font-bold py-3.5 rounded-xl text-sm shadow-md shadow-[#0066ff]/25 transition-all transform active:scale-[0.98]"
        >
          Search Route
        </button>
      </div>
    </div>
  );
}
