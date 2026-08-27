import React, { useState } from 'react';
import {
  Star,
  ShieldCheck,
  Phone,
  MessageCircle,
  Car,
  Bike,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  Share2,
  Sparkles,
  Zap,
  Luggage
} from 'lucide-react';

export default function CarpoolCard({ carpool, onConnect }) {
  const [copied, setCopied] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  const handleShare = () => {
    navigator.clipboard?.writeText?.(
      `Join ${carpool.driverName}'s carpool from ${carpool.from} to ${carpool.to} (${carpool.departureTime}) on Tricode: ${carpool.phone}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isBike = carpool.vehicleType?.toLowerCase().includes('bike') || carpool.vehicleType?.toLowerCase().includes('scooter');

  return (
    <div className="bg-white rounded-3xl border border-slate-200 hover:border-pink-300 p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-200 group flex flex-col justify-between">
      <div>
        {/* Top: Driver Profile & Badges */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={carpool.driverAvatar}
                alt={carpool.driverName}
                className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-md group-hover:scale-105 transition-transform"
              />
              {carpool.verified && (
                <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5 shadow-xs" title="Verified Driver">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="font-bold text-slate-900 text-base">{carpool.driverName}</h4>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="flex items-center gap-1 font-bold text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {carpool.rating}
                </span>
                <span>•</span>
                <span>{carpool.tripsCount} trips</span>
                {carpool.badge && (
                  <>
                    <span>•</span>
                    <span className="text-[10px] font-bold text-pink-600 bg-pink-50 px-2 py-0.2 rounded-full border border-pink-100">
                      {carpool.badge}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Price Tag */}
          <div className="text-right">
            <div className="text-lg sm:text-xl font-black text-slate-900">
              ₹{carpool.pricePerSeat}
            </div>
            <div className="text-[10px] uppercase font-bold text-slate-400">per seat</div>
          </div>
        </div>

        {/* Route Details */}
        <div className="bg-slate-50 rounded-2xl p-3.5 mb-4 border border-slate-100 space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
            <span className="font-medium text-slate-500">From:</span>
            <span className="font-bold text-slate-800 line-clamp-1">{carpool.from}</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
            <span className="font-medium text-slate-500">To:</span>
            <span className="font-bold text-slate-800 line-clamp-1">{carpool.to}</span>
          </div>
          <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-600">
            <span className="flex items-center gap-1 font-semibold text-slate-900">
              <Clock className="w-3.5 h-3.5 text-brand-600" />
              {carpool.departureTime} ({carpool.date})
            </span>
            <span className="text-slate-400 text-[11px]">ETA: {carpool.estimatedArrival}</span>
          </div>
        </div>

        {/* Vehicle Specs & Amenities */}
        <div className="mb-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
              {isBike ? <Bike className="w-4 h-4 text-orange-500" /> : <Car className="w-4 h-4 text-pink-600" />}
              <span>{carpool.vehicleModel}</span>
            </div>
            <span className="text-[11px] font-bold text-slate-400">{carpool.vehicleNumber}</span>
          </div>

          {/* Features Pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {carpool.features?.map((f, i) => (
              <span key={i} className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-lg">
                {f}
              </span>
            ))}
          </div>

          {carpool.bio && (
            <p className="text-xs text-slate-500 italic line-clamp-2 pt-1">
              "{carpool.bio}"
            </p>
          )}
        </div>
      </div>

      {/* Bottom Footer: Seats Available & Actions */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl">
          <Users className="w-3.5 h-3.5" />
          <span>{carpool.seatsAvailable} {carpool.seatsAvailable === 1 ? 'seat' : 'seats'} left</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs transition-colors"
            title="Share ride"
          >
            {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
          </button>

          <a
            href={`https://wa.me/91${carpool.phone.replace(/[^\d]/g, '')}?text=Hi%20${encodeURIComponent(carpool.driverName)},%20I%20found%20your%20ride%20on%20Tricode%20from%20${encodeURIComponent(carpool.from)}%20to%20${encodeURIComponent(carpool.to)}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-xs transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <a
            href={`tel:${carpool.phone}`}
            className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-xs transition-all"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call</span>
          </a>
        </div>
      </div>
    </div>
  );
}
