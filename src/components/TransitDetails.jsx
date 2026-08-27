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
  Car,
  ChevronDown,
  ChevronUp,
  Share2,
  Bookmark,
  Play,
  Users,
  ShieldCheck,
  AlertCircle,
  Accessibility,
  Wifi,
  Sparkles,
  Leaf,
  Navigation,
  Compass
} from 'lucide-react';
import RouteMap from './RouteMap';

export default function TransitDetails({
  route,
  onBack,
  onStartNav,
  onOpenCarpool,
  isSaved,
  onToggleSave
}) {
  const [openStopsLegId, setOpenStopsLegId] = useState('leg-2'); // default accordion open for main train leg
  const [carpoolToggled, setCarpoolToggled] = useState(false);

  if (!route) return null;

  const toggleStops = (legId) => {
    setOpenStopsLegId(openStopsLegId === legId ? null : legId);
  };

  const getLegIcon = (mode) => {
    switch (mode) {
      case 'walk': return <Footprints className="w-4 h-4 text-emerald-600" />;
      case 'train': return <Train className="w-4 h-4 text-blue-600" />;
      case 'metro': return <Train className="w-4 h-4 text-purple-600" />;
      case 'bus': return <Bus className="w-4 h-4 text-amber-600" />;
      case 'two_wheeler':
      case 'bike': return <Bike className="w-4 h-4 text-orange-600" />;
      case 'ferry': return <Ship className="w-4 h-4 text-cyan-600" />;
      case 'car':
      case 'carpool': return <Car className="w-4 h-4 text-pink-600" />;
      default: return <Compass className="w-4 h-4 text-slate-600" />;
    }
  };

  const getLegColor = (mode) => {
    switch (mode) {
      case 'walk': return 'border-emerald-400 bg-emerald-50';
      case 'train': return 'border-blue-400 bg-blue-50';
      case 'metro': return 'border-purple-400 bg-purple-50';
      case 'bus': return 'border-amber-400 bg-amber-50';
      case 'two_wheeler':
      case 'bike': return 'border-orange-400 bg-orange-50';
      case 'ferry': return 'border-cyan-400 bg-cyan-50';
      default: return 'border-slate-300 bg-slate-50';
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200 shadow-xs transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Routes</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleSave(route.id)}
            className={`p-2.5 rounded-2xl border transition-all ${
              isSaved
                ? 'bg-amber-50 text-amber-600 border-amber-300 shadow-xs'
                : 'bg-white text-slate-600 hover:text-slate-900 border-slate-200 shadow-xs'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Route Card Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${route.badgeColor || 'bg-brand-50 text-brand-700 border-brand-200'}`}>
                {route.badge}
              </span>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200">
                <Leaf className="w-3.5 h-3.5" />
                {route.co2}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">
              {route.title}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              {route.from} → {route.to}
            </p>
          </div>

          <div className="flex items-center gap-4 self-start sm:self-auto bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Duration</span>
              <span className="text-lg font-black text-slate-900">{route.totalDuration}</span>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Est. Fare</span>
              <span className="text-lg font-black text-brand-600">{route.price}</span>
            </div>
          </div>
        </div>

        {/* Departure and Live Status bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 text-xs font-medium">
          <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <Clock className="w-4 h-4 text-brand-600" />
            <div>
              <span className="text-slate-500 text-[10px] block">Departure Schedule</span>
              <span className="font-bold text-slate-900">{route.departureTime} – {route.arrivalTime}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-200 text-emerald-900">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <div>
              <span className="text-emerald-700 text-[10px] block font-bold">Live Status</span>
              <span className="font-bold">{route.status}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-blue-50/70 p-2.5 rounded-xl border border-blue-200 text-blue-900">
            <Users className="w-4 h-4 text-blue-600" />
            <div>
              <span className="text-blue-700 text-[10px] block font-bold">Crowd Level</span>
              <span className="font-bold">{route.crowd}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Map Visualizer */}
      <RouteMap route={route} from={route.from} to={route.to} />

      {/* Step-by-Step Detailed Itinerary Breakdown */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Detailed Step-by-Step Itinerary</h2>
            <p className="text-xs text-slate-500">Live platform assignments and accessibility tags</p>
          </div>
          <span className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            {route.legs?.length || 4} Transfer Legs
          </span>
        </div>

        <div className="relative pl-6 sm:pl-8 space-y-6">
          {/* Vertical continuous transit line */}
          <div className="absolute left-3 sm:left-4 top-4 bottom-4 w-0.5 bg-slate-200" />

          {route.legs?.map((leg, idx) => {
            const isAccordionOpen = openStopsLegId === leg.id;
            const hasStops = leg.stops && leg.stops.length > 0;

            return (
              <div key={leg.id || idx} className="relative group">
                {/* Mode Node Icon Indicator */}
                <div className={`absolute -left-6 sm:-left-8 top-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 bg-white flex items-center justify-center shadow-sm z-10 ${getLegColor(leg.mode)}`}>
                  {getLegIcon(leg.mode)}
                </div>

                <div className="bg-slate-50 hover:bg-slate-100/80 rounded-2xl p-4 sm:p-5 border border-slate-200/80 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Leg {idx + 1} • {leg.duration}
                      </span>
                      {leg.distance && (
                        <span className="text-xs text-slate-400 font-medium">({leg.distance})</span>
                      )}
                      {leg.mode === 'metro' && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-md">
                          <Accessibility className="w-3 h-3" /> Step-free
                        </span>
                      )}
                      {leg.mode === 'train' && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-md">
                          <Wifi className="w-3 h-3" /> RailWire WiFi
                        </span>
                      )}
                    </div>

                    {hasStops && (
                      <button
                        type="button"
                        onClick={() => toggleStops(leg.id)}
                        className="flex items-center gap-1 text-xs font-bold text-brand-700 bg-white border border-brand-200 px-2.5 py-1 rounded-xl hover:bg-brand-50 transition-colors self-start sm:self-auto shadow-2xs"
                      >
                        <span>{leg.stopsCount || leg.stops.length} Intermediate Stops</span>
                        {isAccordionOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mt-2">
                    {leg.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 font-medium">
                    {leg.instruction}
                  </p>

                  {leg.liveInfo && (
                    <div className="mt-3 inline-flex items-center gap-2 text-xs bg-white text-slate-700 px-3 py-1.5 rounded-xl border border-slate-200">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>{leg.liveInfo}</span>
                    </div>
                  )}

                  {/* Accordion of intermediate stops */}
                  {hasStops && isAccordionOpen && (
                    <div className="mt-4 pt-3 border-t border-slate-200/80 space-y-2 animate-in fade-in duration-150">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Station Schedule & Platforms
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {leg.stops.map((stop, sIdx) => (
                          <div key={sIdx} className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                              <span className="font-semibold text-slate-800">{stop.name}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] text-slate-500 block">{stop.arr}</span>
                              <span className="text-[10px] font-bold text-brand-600">{stop.platform}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action CTA Box & Carpooling Hook */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 text-white shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase">
                Ready for Departure
              </span>
            </div>
            <h3 className="text-xl font-bold mt-1">Start Live Turn-by-Turn Navigation</h3>
            <p className="text-xs text-slate-300">
              Get real-time audio guidance, missed transfer alerts, and platform track updates.
            </p>
          </div>

          <button
            onClick={onStartNav}
            className="flex items-center justify-center gap-2.5 bg-gradient-to-r from-brand-500 to-emerald-500 hover:from-brand-600 hover:to-emerald-600 text-slate-950 font-black px-6 py-4 rounded-2xl shadow-lg shadow-emerald-500/25 hover:shadow-xl transition-all transform active:scale-95 text-sm sm:text-base shrink-0"
          >
            <Play className="w-5 h-5 fill-slate-950" />
            <span>START NAVIGATION</span>
          </button>
        </div>

        {/* Carpooling along this route toggle */}
        <div className="pt-4 border-t border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-800/60 p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Share a ride along this exact route</p>
              <p className="text-[11px] text-slate-300">
                3 carpoolers (Catherine, Max, Ron) are traveling from TVC to Kochi around this time.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenCarpool}
            className="px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 self-start sm:self-auto shrink-0"
          >
            <span>View 3 Matching Carpools</span>
          </button>
        </div>
      </div>
    </div>
  );
}
