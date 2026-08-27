import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Plus
} from 'lucide-react';
import { MOCK_CARPOOLS_FIGMA } from '../data/mockData';

export default function MobileCarpoolScreen({
  carpools = MOCK_CARPOOLS_FIGMA,
  onOpenOfferModal
}) {
  return (
    <div className="w-full pb-10">
      {/* Sub-header Banner: "Find Your Travel Partner!" (Figma Image 4) */}
      <div className="bg-[#0066ff] text-white py-3.5 px-4 text-center rounded-b-2xl shadow-sm select-none">
        <h2 className="text-base sm:text-lg font-bold tracking-tight">
          Find Your Travel Partner!
        </h2>
      </div>

      {/* Carpool Listings Card */}
      <div className="mx-4 my-4 bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200 shadow-sm overflow-hidden">
        {carpools.map((cp) => (
          <div
            key={cp.id}
            className="p-4 hover:bg-slate-50 transition-colors space-y-1 group"
          >
            {/* Route Title */}
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 leading-snug">
                {cp.fromTo}
              </h3>
              <div className="flex items-center gap-1 shrink-0 opacity-80 group-hover:opacity-100">
                <a
                  href={`tel:${cp.contact}`}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-[#0066ff] hover:bg-blue-50 transition-colors"
                  title="Call"
                >
                  <Phone className="w-3.5 h-3.5" />
                </a>
                <a
                  href={`https://wa.me/91${cp.contact.replace(/[^\d]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-[#00875a] hover:bg-emerald-50 transition-colors"
                  title="WhatsApp"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Date */}
            <div className="text-xs text-slate-500 font-medium">
              {cp.date}
            </div>

            {/* Name | Contact */}
            <div className="text-xs text-slate-900 font-semibold flex items-center gap-2">
              <span>{cp.name}</span>
              <span className="text-slate-400">|</span>
              <a href={`tel:${cp.contact}`} className="text-slate-700 hover:underline">
                {cp.contact}
              </a>
            </div>

            {/* Details */}
            {cp.details && (
              <div className="text-xs text-slate-600 font-medium pt-0.5">
                {cp.details}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Floating Offer Ride CTA */}
      <div className="px-4">
        <button
          type="button"
          onClick={onOpenOfferModal}
          className="w-full bg-[#00875a] hover:bg-[#00704a] text-white font-bold py-3 rounded-xl text-xs shadow-md flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          <span>Post Your Travel Plan</span>
        </button>
      </div>
    </div>
  );
}
