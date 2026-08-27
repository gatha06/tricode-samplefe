import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Navigation2,
  Maximize2,
  ZoomIn,
  ZoomOut,
  Layers,
  Sparkles,
  Info,
  Car,
  Train,
  Bus
} from 'lucide-react';

export default function RouteMap({ route, from, to }) {
  const [mapType, setMapType] = useState('transit'); // 'transit' | 'satellite' | 'topo'
  const [activeMarker, setActiveMarker] = useState(null);
  const [vehiclePosition, setVehiclePosition] = useState(25); // percentage along route

  // Simulate vehicle moving along the transit route
  useEffect(() => {
    const interval = setInterval(() => {
      setVehiclePosition((prev) => (prev >= 90 ? 15 : prev + 2.5));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const points = route?.mapPoints || [
    { name: from || 'Trivandrum Central', lat: 8.48, lng: 76.94, type: 'start' },
    { name: 'Kollam Jn', lat: 8.88, lng: 76.59, type: 'waypoint' },
    { name: 'Kottayam', lat: 9.59, lng: 76.52, type: 'waypoint' },
    { name: 'Ernakulam South', lat: 9.96, lng: 76.28, type: 'transfer' },
    { name: to || 'TinkerSpace Kochi', lat: 10.05, lng: 76.33, type: 'end' }
  ];

  return (
    <div className="relative w-full h-80 sm:h-96 bg-slate-900 rounded-3xl overflow-hidden shadow-inner border border-slate-800 select-none">
      {/* Dynamic Background Texture according to mapType */}
      {mapType === 'transit' && (
        <div className="absolute inset-0 bg-[#0f172a] opacity-90">
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#38bdf8" strokeWidth="0.75" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          {/* Backwater Coastal outline simulation */}
          <path
            d="M 120,0 Q 180,150 140,250 T 200,400"
            fill="none"
            stroke="#0284c7"
            strokeWidth="18"
            opacity="0.25"
          />
        </div>
      )}

      {mapType === 'satellite' && (
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950 via-slate-900 to-teal-950 opacity-95">
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px] opacity-15" />
        </div>
      )}

      {/* SVG Canvas for Route Polyline & Markers */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 350" preserveAspectRatio="none">
        {/* Background shadow glow line */}
        <path
          d="M 80,290 C 180,240 240,180 340,140 S 480,90 520,50"
          fill="none"
          stroke="#059669"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.3"
        />

        {/* Primary Polyline */}
        <path
          d="M 80,290 C 180,240 240,180 340,140 S 480,90 520,50"
          fill="none"
          stroke="#10b981"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Animated Dash overlay */}
        <path
          d="M 80,290 C 180,240 240,180 340,140 S 480,90 520,50"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.5"
          className="animate-transit-dash"
          opacity="0.8"
        />

        {/* Intermediate Stop Dots */}
        <circle cx="80" cy="290" r="8" fill="#10b981" stroke="#ffffff" strokeWidth="3" />
        <circle cx="210" cy="210" r="6" fill="#3b82f6" stroke="#ffffff" strokeWidth="2.5" />
        <circle cx="340" cy="140" r="6" fill="#8b5cf6" stroke="#ffffff" strokeWidth="2.5" />
        <circle cx="430" cy="95" r="6" fill="#06b6d4" stroke="#ffffff" strokeWidth="2.5" />
        <circle cx="520" cy="50" r="9" fill="#ef4444" stroke="#ffffff" strokeWidth="3" />
      </svg>

      {/* Simulated Live Vehicle Marker along path */}
      <div
        className="absolute transition-all duration-1000 ease-linear pointer-events-none"
        style={{
          left: `${15 + vehiclePosition * 0.72}%`,
          top: `${80 - vehiclePosition * 0.75}%`,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div className="relative flex items-center justify-center">
          <span className="w-8 h-8 rounded-full bg-emerald-500/40 animate-ping absolute" />
          <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg border-2 border-white z-10">
            <Navigation2 className="w-4 h-4 transform rotate-45" />
          </div>
          <div className="absolute top-9 whitespace-nowrap bg-slate-950/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-700 shadow-md">
            Live Vande Bharat (92 km/h)
          </div>
        </div>
      </div>

      {/* Origin Marker Label */}
      <div className="absolute left-6 bottom-4 bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white text-xs px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        <div>
          <p className="font-bold text-[11px] leading-tight">Start: {from || 'Trivandrum (TVC)'}</p>
          <p className="text-[10px] text-slate-400">Platform 1</p>
        </div>
      </div>

      {/* Destination Marker Label */}
      <div className="absolute right-6 top-4 bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white text-xs px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
        <div>
          <p className="font-bold text-[11px] leading-tight">Destination: {to || 'TinkerSpace Kochi'}</p>
          <p className="text-[10px] text-emerald-400">ETA 09:41 AM</p>
        </div>
      </div>

      {/* Top Map Layer Switcher */}
      <div className="absolute top-4 left-4 flex items-center gap-1 bg-slate-950/80 backdrop-blur-md p-1 rounded-xl border border-slate-700/80 text-xs">
        <button
          onClick={() => setMapType('transit')}
          className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
            mapType === 'transit' ? 'bg-brand-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
          }`}
        >
          Transit Vector
        </button>
        <button
          onClick={() => setMapType('satellite')}
          className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
            mapType === 'satellite' ? 'bg-brand-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
          }`}
        >
          Eco Satellite
        </button>
      </div>

      {/* Bottom Live Polyline Speed badge */}
      <div className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-xl border border-slate-700 text-[11px] text-slate-300 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span>Live GPS Connected</span>
      </div>
    </div>
  );
}
