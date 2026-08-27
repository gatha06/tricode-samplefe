import React from 'react';
import {
  Clock,
  ArrowRight,
  TrendingDown,
  Bookmark,
  Share2,
  ChevronRight,
  Sparkles,
  Leaf,
  Users,
  Footprints,
  Train,
  Bus,
  Bike,
  Ship,
  Car
} from 'lucide-react';

export default function RouteCard({
  route,
  onSelectRoute,
  isSaved,
  onToggleSave
}) {
  const getStepIcon = (mode) => {
    switch (mode) {
      case 'walk': return <Footprints className="w-3.5 h-3.5" />;
      case 'train': return <Train className="w-3.5 h-3.5" />;
      case 'metro': return <Train className="w-3.5 h-3.5" />;
      case 'bus': return <Bus className="w-3.5 h-3.5" />;
      case 'two_wheeler':
      case 'bike': return <Bike className="w-3.5 h-3.5" />;
      case 'ferry': return <Ship className="w-3.5 h-3.5" />;
      case 'car':
      case 'carpool': return <Car className="w-3.5 h-3.5" />;
      default: return <Sparkles className="w-3.5 h-3.5" />;
    }
  };

  const getStepBg = (mode) => {
    switch (mode) {
      case 'walk': return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'train': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'metro': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'bus': return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'two_wheeler':
      case 'bike': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'ferry': return 'bg-cyan-100 text-cyan-800 border-cyan-300';
      case 'carpool': return 'bg-pink-100 text-pink-800 border-pink-300';
      default: return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 hover:border-brand-400 p-5 shadow-sm hover:shadow-md transition-all duration-200 group">
      {/* Header: Title & Badges */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            {route.badge && (
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${route.badgeColor || 'bg-brand-50 text-brand-700 border-brand-200'}`}>
                {route.badge}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
              <Leaf className="w-3 h-3" />
              {route.co2}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-brand-700 transition-colors">
            {route.title}
          </h3>
        </div>

        {/* Action: Save & Duration Badge */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(route.id);
            }}
            aria-label="Save Route"
            className={`p-2 rounded-xl border transition-colors ${
              isSaved
                ? 'bg-amber-50 text-amber-600 border-amber-300'
                : 'bg-slate-50 text-slate-400 hover:text-slate-700 border-slate-200'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500 text-amber-500' : ''}`} />
          </button>
          
          <div className="bg-slate-900 text-white font-extrabold text-sm sm:text-base px-3.5 py-1.5 rounded-xl shadow-xs">
            {route.totalDuration}
          </div>
        </div>
      </div>

      {/* Time & Departure Schedule */}
      <div className="flex items-center justify-between py-2.5 px-3.5 bg-slate-50 rounded-xl mb-4 text-xs font-medium text-slate-700">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-brand-600" />
          <span className="font-bold text-slate-900 text-sm">{route.departureTime}</span>
          <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-bold text-slate-900 text-sm">{route.arrivalTime}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-bold text-slate-900 text-sm sm:text-base">{route.price}</span>
        </div>
      </div>

      {/* Timeline Steps Visualizer */}
      <div className="mb-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5">
          {route.summarySteps?.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-medium shrink-0 ${getStepBg(step.mode)}`}>
                {getStepIcon(step.mode)}
                <span>{step.label}</span>
                <span className="text-[10px] opacity-75 font-semibold">({step.time})</span>
              </div>
              {idx < route.summarySteps.length - 1 && (
                <span className="text-slate-300 shrink-0">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Status Footer & View Details CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
        <div className="flex items-center gap-3 text-xs text-slate-600">
          <span className="flex items-center gap-1.5 font-medium text-emerald-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {route.status}
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-500">{route.crowd}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelectRoute(route)}
          className="flex items-center justify-center gap-1.5 text-xs font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 px-4 py-2 rounded-xl transition-colors group/btn self-end sm:self-auto w-full sm:w-auto"
        >
          <span>View Itinerary Breakdown</span>
          <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}
