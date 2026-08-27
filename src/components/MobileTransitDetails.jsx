import React, { useState } from 'react';
import {
  ArrowLeft,
  Clock,
  MapPin,
  Footprints,
  Train,
  Bus,
  Bike,
  Ship,
  ChevronDown,
  ChevronUp,
  Play,
  Users,
  ShieldCheck,
  Navigation,
  Sparkles
} from 'lucide-react';
import RouteMap from './RouteMap';

export default function MobileTransitDetails({
  route,
  onBack,
  onStartNav,
  onOpenCarpool
}) {
  const [openStopsIndex, setOpenStopsIndex] = useState(0);

  if (!route) return null;

  return (
    <div className="w-full pb-10 space-y-4">
      {/* Mint Green Header */}
      <div className="bg-[#e6f9ed] px-4 py-3 border-b border-emerald-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-1 text-slate-700 hover:text-slate-900 transition-colors"
            aria-label="Back to results"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <span className="block text-[10px] text-slate-500 font-bold uppercase">Itinerary Details</span>
            <h2 className="text-sm font-bold text-slate-900 leading-tight">
              {route.hours} {route.minutes} • {route.title || 'Multi-modal Route'}
            </h2>
          </div>
        </div>

        <span className="text-xs font-black text-[#0066ff] bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
          {route.price || '₹240'}
        </span>
      </div>

      {/* Map Header */}
      <div className="px-4">
        <RouteMap from="Trivandrum" to="Tinker Space Kochi" />
      </div>

      {/* Step by Step Timeline List */}
      <div className="px-4 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
          Route Breakdown
        </div>

        <div className="space-y-3">
          {route.legs?.map((leg, idx) => {
            const hasStops = leg.stops && leg.stops.length > 0;
            const isOpen = openStopsIndex === idx;

            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-xl bg-blue-50 text-[#0066ff] flex items-center justify-center font-bold">
                      {leg.mode === 'train' ? <Train className="w-4 h-4" /> : leg.mode === 'bus' ? <Bus className="w-4 h-4" /> : <Footprints className="w-4 h-4" />}
                    </div>
                    <span className="text-xs font-bold text-slate-900">{leg.title}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                    {leg.time}
                  </span>
                </div>

                <p className="text-xs text-slate-600 pl-9 font-medium">
                  {leg.instruction}
                </p>

                {hasStops && (
                  <div className="pl-9 pt-1">
                    <button
                      type="button"
                      onClick={() => setOpenStopsIndex(isOpen ? -1 : idx)}
                      className="text-[11px] font-bold text-[#0066ff] flex items-center gap-1 hover:underline"
                    >
                      <span>{leg.stops.length} intermediate stops</span>
                      {isOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>

                    {isOpen && (
                      <div className="mt-2 space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-[11px] text-slate-700">
                        {leg.stops.map((st, sIdx) => (
                          <div key={sIdx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
                            <span>{st}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Start Navigation Action Button */}
      <div className="px-4 pt-2 space-y-2.5">
        <button
          type="button"
          onClick={onStartNav}
          className="w-full bg-[#0066ff] hover:bg-[#0052cc] text-white font-bold py-3.5 rounded-xl text-sm shadow-md flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>START NAVIGATION</span>
        </button>

        <button
          type="button"
          onClick={onOpenCarpool}
          className="w-full bg-pink-50 hover:bg-pink-100 text-pink-700 font-bold py-2.5 rounded-xl text-xs border border-pink-200 flex items-center justify-center gap-1.5 transition-colors"
        >
          <Users className="w-3.5 h-3.5 text-pink-600" />
          <span>Find Carpool along this route</span>
        </button>
      </div>
    </div>
  );
}
