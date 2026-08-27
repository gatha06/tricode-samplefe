import React, { useState } from 'react';
import {
  MapPin,
  Navigation,
  ArrowUpDown,
  Calendar,
  Clock,
  Search,
  Users,
  Car,
  Phone,
  User,
  ShieldCheck,
  Luggage,
  Sparkles,
  Zap,
  CheckCircle2
} from 'lucide-react';
import ModeSelector from './ModeSelector';
import { POPULAR_LOCATIONS } from '../data/mockData';

export default function SearchForm({
  origin,
  setOrigin,
  destination,
  setDestination,
  journeyDate,
  setJourneyDate,
  selectedMode,
  setSelectedMode,
  isCarpoolOnly,
  setIsCarpoolOnly,
  onSearch,
  onOpenOfferRide
}) {
  const [showOriginSuggestions, setShowOriginSuggestions] = useState(false);
  const [showDestSuggestions, setShowDestSuggestions] = useState(false);
  const [carpoolType, setCarpoolType] = useState('find'); // 'find' | 'offer'
  const [riderName, setRiderName] = useState('');
  const [riderPhone, setRiderPhone] = useState('');
  const [luggageSize, setLuggageSize] = useState('medium');
  const [seatsNeeded, setSeatsNeeded] = useState(1);
  const [extraNotes, setExtraNotes] = useState('');

  const handleSwap = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  const handleQuickDate = (type) => {
    const today = new Date();
    if (type === 'today') {
      setJourneyDate(today.toISOString().split('T')[0]);
    } else if (type === 'tomorrow') {
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      setJourneyDate(tomorrow.toISOString().split('T')[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-200/80 overflow-hidden transition-all">
      {/* Top Banner / Tab switch */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-5 sm:p-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Plan Your Journey</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-malayalam">
              കേരളത്തിലെ അതിവേഗ മൾട്ടി-മോഡൽ യാത്രാ വിവരങ്ങൾ (Multi-modal transit & carpools)
            </p>
          </div>

          {/* Carpooling Toggle Switch */}
          <div className="flex items-center self-start sm:self-auto bg-slate-800/90 border border-slate-700/80 rounded-2xl p-1.5 shadow-inner">
            <button
              type="button"
              onClick={() => setIsCarpoolOnly(false)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                !isCarpoolOnly
                  ? 'bg-brand-500 text-white shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>Public Transit</span>
            </button>

            <button
              type="button"
              onClick={() => setIsCarpoolOnly(true)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                isCarpoolOnly
                  ? 'bg-pink-600 text-white shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Carpooling</span>
              <span className="px-1.5 py-0.2 rounded-full bg-pink-400/30 text-[10px] font-bold text-pink-200 uppercase">
                Active
              </span>
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-6">
        {/* Origin and Destination Card with Swap */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-3 p-3 sm:p-4 bg-slate-50/80 rounded-2xl border border-slate-200/80">
          {/* Origin Input */}
          <div className="relative">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
              <span>Origin / From</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-600">
                <MapPin className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                onFocus={() => setShowOriginSuggestions(true)}
                placeholder="e.g. Trivandrum Central (TVC)"
                className="w-full pl-11 pr-4 py-3 bg-white rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-slate-800 text-sm font-medium transition-all shadow-xs"
                required
              />
            </div>

            {/* Quick Origin Suggestions */}
            {showOriginSuggestions && (
              <div className="absolute z-20 top-full left-0 right-0 mt-1.5 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 max-h-48 overflow-y-auto">
                <div className="text-[10px] font-bold uppercase text-slate-400 px-2 py-1">Popular Starting Points</div>
                {POPULAR_LOCATIONS.slice(0, 5).map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => {
                      setOrigin(loc.name);
                      setShowOriginSuggestions(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-emerald-50 text-xs text-slate-700 flex items-center justify-between group"
                  >
                    <span className="font-semibold group-hover:text-emerald-700">{loc.name}</span>
                    <span className="text-[10px] text-slate-400">{loc.type}</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setShowOriginSuggestions(false)}
                  className="w-full text-center text-[11px] text-slate-400 py-1 hover:text-slate-600 border-t mt-1"
                >
                  Close suggestions
                </button>
              </div>
            )}
          </div>

          {/* Swap Button (Absolute for desktop/tablet, inline for mobile) */}
          <div className="flex items-center justify-center my-[-8px] md:my-0 md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-10">
            <button
              type="button"
              onClick={handleSwap}
              aria-label="Swap Origin and Destination"
              className="p-2.5 rounded-full bg-white hover:bg-brand-50 text-slate-600 hover:text-brand-600 border border-slate-200 hover:border-brand-300 shadow-md hover:shadow-lg transition-all active:rotate-180 duration-300"
            >
              <ArrowUpDown className="w-4 h-4" />
            </button>
          </div>

          {/* Destination Input */}
          <div className="relative">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500 inline-block" />
              <span>Destination / To</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-rose-600">
                <Navigation className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                onFocus={() => setShowDestSuggestions(true)}
                placeholder="e.g. TinkerSpace Kochi"
                className="w-full pl-11 pr-4 py-3 bg-white rounded-xl border border-slate-200 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 text-slate-800 text-sm font-medium transition-all shadow-xs"
                required
              />
            </div>

            {/* Quick Destination Suggestions */}
            {showDestSuggestions && (
              <div className="absolute z-20 top-full left-0 right-0 mt-1.5 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 max-h-48 overflow-y-auto">
                <div className="text-[10px] font-bold uppercase text-slate-400 px-2 py-1">Popular Destinations</div>
                {POPULAR_LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => {
                      setDestination(loc.name);
                      setShowDestSuggestions(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-rose-50 text-xs text-slate-700 flex items-center justify-between group"
                  >
                    <span className="font-semibold group-hover:text-rose-700">{loc.name}</span>
                    <span className="text-[10px] text-slate-400">{loc.city}</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setShowDestSuggestions(false)}
                  className="w-full text-center text-[11px] text-slate-400 py-1 hover:text-slate-600 border-t mt-1"
                >
                  Close suggestions
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Date Selector & Quick Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-brand-600" />
              <span>Journey Date</span>
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="date"
                  value={journeyDate}
                  onChange={(e) => setJourneyDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-slate-800 text-sm font-medium focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                />
              </div>
              <button
                type="button"
                onClick={() => handleQuickDate('today')}
                className="px-3 py-2 bg-slate-100 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-300 border border-slate-200 rounded-xl text-xs font-semibold transition-all"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => handleQuickDate('tomorrow')}
                className="px-3 py-2 bg-slate-100 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-300 border border-slate-200 rounded-xl text-xs font-semibold transition-all"
              >
                Tomorrow
              </button>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-brand-600" />
              <span>Departure Time</span>
            </label>
            <select
              defaultValue="now"
              className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-slate-800 text-sm font-medium focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
            >
              <option value="now">Leave Now (Live)</option>
              <option value="morning">Early Morning (5:00 - 8:00 AM)</option>
              <option value="noon">Midday (11:00 AM - 2:00 PM)</option>
              <option value="evening">Evening (4:00 - 8:00 PM)</option>
              <option value="night">Night Express</option>
            </select>
          </div>
        </div>

        {/* Mode Selector */}
        {!isCarpoolOnly && (
          <ModeSelector
            selectedMode={selectedMode}
            onSelectMode={setSelectedMode}
          />
        )}

        {/* Carpooling Expanded Form State */}
        {isCarpoolOnly && (
          <div className="bg-pink-50/70 border border-pink-200 rounded-2xl p-4 sm:p-5 space-y-4 animate-in fade-in slide-in-from-top-3 duration-200">
            <div className="flex items-center justify-between border-b border-pink-200/80 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-pink-600 text-white flex items-center justify-center shadow-xs">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Carpool & Ride Sharing Details</h3>
                  <p className="text-[11px] text-pink-700">Find verified commuters heading towards your destination</p>
                </div>
              </div>

              {/* Ride Mode switch */}
              <div className="flex items-center bg-white p-1 rounded-xl border border-pink-200">
                <button
                  type="button"
                  onClick={() => setCarpoolType('find')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    carpoolType === 'find'
                      ? 'bg-pink-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Need a Ride
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCarpoolType('offer');
                    onOpenOfferRide();
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    carpoolType === 'offer'
                      ? 'bg-pink-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Offer a Ride
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Your Name</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    value={riderName}
                    onChange={(e) => setRiderName(e.target.value)}
                    placeholder="e.g. Sreekumar"
                    className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-pink-200 text-xs font-medium focus:ring-2 focus:ring-pink-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Contact Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="tel"
                    value={riderPhone}
                    onChange={(e) => setRiderPhone(e.target.value)}
                    placeholder="+91 98470 xxxxx"
                    className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-pink-200 text-xs font-medium focus:ring-2 focus:ring-pink-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Seats Needed</label>
                <select
                  value={seatsNeeded}
                  onChange={(e) => setSeatsNeeded(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white rounded-xl border border-pink-200 text-xs font-medium focus:ring-2 focus:ring-pink-500"
                >
                  <option value={1}>1 Passenger</option>
                  <option value={2}>2 Passengers</option>
                  <option value={3}>3 Passengers</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Luggage</label>
                <select
                  value={luggageSize}
                  onChange={(e) => setLuggageSize(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-xl border border-pink-200 text-xs font-medium focus:ring-2 focus:ring-pink-500"
                >
                  <option value="small">Backpack Only</option>
                  <option value="medium">1 Trolley Bag</option>
                  <option value="large">Heavy Luggage</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-pink-800 bg-white/70 px-3 py-2 rounded-xl border border-pink-100">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>All drivers have verified Aadhaar/Driver License and Kerala Police Cleared badges.</span>
            </div>
          </div>
        )}

        {/* Submit Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-brand-600 via-emerald-600 to-teal-600 hover:from-brand-700 hover:to-teal-700 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-brand-500/25 hover:shadow-xl hover:shadow-brand-500/30 flex items-center justify-center gap-2.5 transition-all transform active:scale-[0.99]"
          >
            <Search className="w-5 h-5" />
            <span className="text-base">
              {isCarpoolOnly ? 'Find Carpool Partners' : 'Search Routes & Timelines'}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
