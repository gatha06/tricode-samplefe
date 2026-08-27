import React from 'react';
import {
  Footprints,
  Bike,
  Bus,
  Train,
  Ship,
  Car,
  Layers,
  Sparkles,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export function getModeIcon(mode, className = 'w-5 h-5') {
  switch (mode) {
    case 'walk':
      return <Footprints className={className} />;
    case 'two_wheeler':
    case 'bike':
      return <Bike className={className} />;
    case 'bus':
      return <Bus className={className} />;
    case 'train':
      return <Train className={className} />;
    case 'ferry':
    case 'ship':
      return <Ship className={className} />;
    case 'car':
    case 'carpool':
      return <Car className={className} />;
    case 'all':
    default:
      return <Layers className={className} />;
  }
}

export function getModeBadgeColor(mode) {
  switch (mode) {
    case 'walk':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'two_wheeler':
    case 'bike':
      return 'bg-orange-50 text-orange-700 border-orange-200';
    case 'bus':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'train':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'metro':
      return 'bg-purple-50 text-purple-700 border-purple-200';
    case 'ferry':
    case 'ship':
      return 'bg-cyan-50 text-cyan-700 border-cyan-200';
    case 'car':
    case 'carpool':
      return 'bg-pink-50 text-pink-700 border-pink-200';
    default:
      return 'bg-slate-50 text-slate-700 border-slate-200';
  }
}

export function formatCurrency(amount) {
  return typeof amount === 'number' ? `₹${amount}` : amount;
}
