import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  Filter,
  PlusCircle,
  ShieldCheck,
  Zap,
  Bike,
  Car,
  Sparkles,
  Heart,
  Calendar,
  MapPin
} from 'lucide-react';
import CarpoolCard from './CarpoolCard';
import { APP_STATS } from '../data/mockData';

export default function CarpoolSection({
  carpools = [],
  onOpenOfferRide,
  searchFilter = '',
  onBackToSearch
}) {
  const [filterType, setFilterType] = useState('all'); // 'all' | 'car' | 'ev' | 'bike' | 'women'
  const [searchQuery, setSearchQuery] = useState(searchFilter);

  const filteredList = useMemo(() => {
    let result = [...carpools];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.driverName.toLowerCase().includes(q) ||
          c.from.toLowerCase().includes(q) ||
          c.to.toLowerCase().includes(q) ||
          c.vehicleModel.toLowerCase().includes(q)
      );
    }

    if (filterType === 'car') {
      result = result.filter((c) => !c.vehicleType?.toLowerCase().includes('bike') && !c.vehicleType?.toLowerCase().includes('scooter'));
    } else if (filterType === 'bike') {
      result = result.filter((c) => c.vehicleType?.toLowerCase().includes('bike') || c.vehicleType?.toLowerCase().includes('scooter'));
    } else if (filterType === 'ev') {
      result = result.filter((c) => c.vehicleModel?.toLowerCase().includes('ev') || c.vehicleModel?.toLowerCase().includes('ather') || c.vehicleType?.toLowerCase().includes('ev'));
    } else if (filterType === 'women') {
      result = result.filter((c) => c.genderPreference?.toLowerCase().includes('women'));
    }

    return result;
  }, [carpools, searchQuery, filterType]);

  return (
    <div className="space-y-6">
      {/* Hero Banner for Carpooling */}
      <div className="bg-gradient-to-br from-pink-900 via-purple-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-10 top-6 hidden lg:block opacity-20">
          <Users className="w-48 h-48" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/20 border border-pink-400/30 text-pink-200 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Community Driven Commute</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            Find Your Travel Partner!
          </h1>
          <p className="text-sm text-pink-100/90 font-medium">
            Share empty car seats or bike pillion rides across Kerala. Save fuel, cut carbon emissions, and make friendly connections on your daily commute.
          </p>

          {/* Quick Platform Metrics */}
          <div className="grid grid-cols-3 gap-3 pt-3">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
              <span className="text-lg sm:text-xl font-black text-white block">{APP_STATS.activeCommuters}</span>
              <span className="text-[10px] text-pink-200 uppercase font-bold">Verified Riders</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
              <span className="text-lg sm:text-xl font-black text-emerald-300 block">{APP_STATS.co2SavedTons}</span>
              <span className="text-[10px] text-pink-200 uppercase font-bold">CO₂ Saved</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
              <span className="text-lg sm:text-xl font-black text-amber-300 block">{APP_STATS.avgTripSatisfaction}</span>
              <span className="text-[10px] text-pink-200 uppercase font-bold">Avg Rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by driver name (Catherine, Max, Ron), city or destination..."
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 rounded-2xl border border-slate-200 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all"
            />
          </div>

          <button
            onClick={onOpenOfferRide}
            className="flex items-center justify-center gap-2 bg-pink-600 hover:bg-pink-700 text-white text-xs font-bold px-5 py-3 rounded-2xl shadow-md shadow-pink-500/20 hover:shadow-lg transition-all shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Offer a Ride</span>
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider shrink-0">Filter:</span>
          
          <button
            onClick={() => setFilterType('all')}
            className={`px-3.5 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-all ${
              filterType === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            All Listings ({carpools.length})
          </button>

          <button
            onClick={() => setFilterType('car')}
            className={`px-3.5 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              filterType === 'car'
                ? 'bg-pink-600 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Car className="w-3.5 h-3.5" />
            <span>Car Pool</span>
          </button>

          <button
            onClick={() => setFilterType('bike')}
            className={`px-3.5 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              filterType === 'bike'
                ? 'bg-orange-600 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Bike className="w-3.5 h-3.5" />
            <span>Bike Share</span>
          </button>

          <button
            onClick={() => setFilterType('ev')}
            className={`px-3.5 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              filterType === 'ev'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>EV Green Only</span>
          </button>

          <button
            onClick={() => setFilterType('women')}
            className={`px-3.5 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              filterType === 'women'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Women Preferred</span>
          </button>
        </div>
      </div>

      {/* Carpool Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredList.length > 0 ? (
          filteredList.map((cp) => (
            <CarpoolCard key={cp.id} carpool={cp} />
          ))
        ) : (
          <div className="md:col-span-2 bg-white rounded-3xl p-10 text-center border border-slate-200 space-y-3">
            <div className="w-12 h-12 rounded-full bg-pink-100 text-pink-600 mx-auto flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">No matching carpool rides found</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Be the first to offer a ride or adjust your search filter!
            </p>
            <button
              onClick={onOpenOfferRide}
              className="bg-pink-600 text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              Post a New Ride
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
