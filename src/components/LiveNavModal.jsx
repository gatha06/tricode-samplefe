import React, { useState, useEffect } from 'react';
import {
  X,
  Navigation2,
  Volume2,
  VolumeX,
  AlertTriangle,
  Compass,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  PhoneCall
} from 'lucide-react';

export default function LiveNavModal({ isOpen, onClose, route }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [speed, setSpeed] = useState(78);
  const [muted, setMuted] = useState(false);
  const [showSosConfirm, setShowSosConfirm] = useState(false);

  // Simulate progress through itinerary legs
  const legs = route?.legs || [
    { title: 'Walk to Platform 1', instruction: 'Head north on Station Road', duration: '5 mins', mode: 'walk' },
    { title: 'Board Vande Bharat 20634', instruction: 'Coach C4 • Platform 1', duration: '3h 18m', mode: 'train' },
    { title: 'Transfer to Kochi Metro Blue Line', instruction: 'Ernakulam South Gate 2 to Kalamassery', duration: '24 mins', mode: 'metro' },
    { title: 'Arrive at TinkerSpace Kochi', instruction: 'Walk 200m to Maker Village main gate', duration: '4 mins', mode: 'walk' },
  ];

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      // simulate speed fluctuating realistically
      setSpeed(Math.floor(75 + Math.random() * 18));
    }, 2000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const currentLeg = legs[currentStepIndex] || legs[0];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col justify-between text-white p-4 sm:p-6 overflow-hidden select-none animate-in fade-in duration-200">
      {/* Top HUD: Current Navigation Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-emerald-500/30 animate-pulse">
            <Navigation2 className="w-6 h-6 transform -rotate-45" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <h2 className="text-sm sm:text-base font-bold text-emerald-400">Live GPS Navigation Active</h2>
            </div>
            <p className="text-xs text-slate-400">{route?.title || 'Multi-Modal Route'}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMuted(!muted)}
            className={`p-2.5 rounded-xl border transition-colors ${
              muted ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-emerald-950 text-emerald-400 border-emerald-700'
            }`}
            title="Audio Guidance"
          >
            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-colors flex items-center gap-1.5"
          >
            <X className="w-4 h-4" />
            <span>End Trip</span>
          </button>
        </div>
      </div>

      {/* Main Instruction Card */}
      <div className="max-w-2xl mx-auto w-full my-auto space-y-6">
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl" />

          {/* Turn direction banner */}
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/20">
              <Navigation2 className="w-10 h-10 transform rotate-12" />
            </div>

            <div className="space-y-1">
              <span className="text-xs uppercase font-bold text-emerald-400 tracking-wider">
                Step {currentStepIndex + 1} of {legs.length} • {currentLeg.duration}
              </span>
              <h3 className="text-xl sm:text-3xl font-black text-white leading-tight">
                {currentLeg.title}
              </h3>
              <p className="text-sm text-slate-300 font-medium">
                {currentLeg.instruction}
              </p>
            </div>
          </div>

          {/* Live Speed and Distance Gauge */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800">
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 text-center">
              <span className="text-2xl sm:text-3xl font-black text-emerald-400">{speed}</span>
              <span className="text-[10px] text-slate-400 block font-bold uppercase">km/h Speed</span>
            </div>

            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 text-center">
              <span className="text-2xl sm:text-3xl font-black text-white">09:41</span>
              <span className="text-[10px] text-slate-400 block font-bold uppercase">ETA Arrival</span>
            </div>

            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 text-center">
              <span className="text-2xl sm:text-3xl font-black text-sky-400">124</span>
              <span className="text-[10px] text-slate-400 block font-bold uppercase">km Remaining</span>
            </div>
          </div>

          {/* Step Switcher Simulator */}
          <div className="flex items-center justify-between pt-2">
            <button
              disabled={currentStepIndex === 0}
              onClick={() => setCurrentStepIndex((p) => Math.max(0, p - 1))}
              className="px-4 py-2 rounded-xl bg-slate-800 disabled:opacity-30 text-xs font-bold hover:bg-slate-700"
            >
              Previous Leg
            </button>

            <span className="text-xs text-slate-400">
              Simulating live progression
            </span>

            <button
              disabled={currentStepIndex === legs.length - 1}
              onClick={() => setCurrentStepIndex((p) => Math.min(legs.length - 1, p + 1))}
              className="px-4 py-2 rounded-xl bg-emerald-600 disabled:opacity-30 text-xs font-bold hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20"
            >
              Next Step →
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Emergency Helpline & SOS */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800 pt-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Connected to Indian Railways GPS & Kerala Transit Feed</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSosConfirm(true)}
            className="flex items-center gap-2 bg-rose-600/90 hover:bg-rose-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-rose-600/20"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Emergency SOS (112 / 139)</span>
          </button>
        </div>
      </div>

      {/* SOS Alert Modal */}
      {showSosConfirm && (
        <div className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-rose-500 rounded-3xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 mx-auto flex items-center justify-center">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Emergency Support Contacts</h4>
            <div className="space-y-2 text-xs text-left">
              <a href="tel:112" className="block p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold flex items-center justify-between">
                <span>Kerala Police Emergency</span>
                <span className="text-rose-400 font-bold">112</span>
              </a>
              <a href="tel:139" className="block p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold flex items-center justify-between">
                <span>Railway Security (RPF)</span>
                <span className="text-sky-400 font-bold">139</span>
              </a>
              <a href="tel:04712463799" className="block p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold flex items-center justify-between">
                <span>KSRTC Control Room</span>
                <span className="text-amber-400 font-bold">0471-2463799</span>
              </a>
            </div>
            <button
              onClick={() => setShowSosConfirm(false)}
              className="w-full py-2 bg-slate-800 rounded-xl text-xs font-bold text-slate-300 hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
