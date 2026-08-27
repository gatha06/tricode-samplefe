import React from 'react';
import {
  Bookmark,
  ArrowLeft,
  Trash2,
  ChevronRight,
  Clock,
  MapPin,
  Sparkles
} from 'lucide-react';
import RouteCard from './RouteCard';
import { MOCK_ROUTES } from '../data/mockData';

export default function SavedRoutesView({
  savedRouteIds = [],
  onSelectRoute,
  onToggleSave,
  onBackToSearch
}) {
  const savedRoutes = MOCK_ROUTES.filter((r) => savedRouteIds.includes(r.id));

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToSearch}
              className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-amber-500 fill-amber-500" />
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">Saved Routes</h2>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Your bookmarked commutes and favourite transit itineraries</p>
            </div>
          </div>

          <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-xl">
            {savedRoutes.length} Saved
          </span>
        </div>
      </div>

      {savedRoutes.length > 0 ? (
        <div className="space-y-4">
          {savedRoutes.map((route) => (
            <RouteCard
              key={route.id}
              route={route}
              onSelectRoute={onSelectRoute}
              isSaved={true}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
          <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-500 mx-auto flex items-center justify-center">
            <Bookmark className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No Saved Routes Yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Click the bookmark icon on any transit route or carpool to quickly access it anytime.
          </p>
          <button
            onClick={onBackToSearch}
            className="bg-brand-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md"
          >
            Explore Routes
          </button>
        </div>
      )}
    </div>
  );
}
