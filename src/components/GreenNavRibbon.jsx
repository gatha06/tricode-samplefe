import React from 'react';
import {
  Facebook,
  Twitter,
  Youtube,
  Instagram
} from 'lucide-react';

export default function GreenNavRibbon({
  activeTab,
  onNavigate,
  onOpenContact,
  onOpenFeedback
}) {
  return (
    <div className="bg-[#00875a] text-white px-3 py-1.5 flex items-center justify-between text-[11px] font-medium select-none shadow-xs">
      {/* Navigation Links */}
      <nav className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar">
        <button
          onClick={() => onNavigate('home')}
          className={`hover:text-emerald-200 transition-colors whitespace-nowrap ${
            activeTab === 'home' || activeTab === 'search' || activeTab === 'results' || activeTab === 'details'
              ? 'font-bold underline underline-offset-2 text-white'
              : 'text-emerald-50 opacity-90'
          }`}
        >
          Home
        </button>

        <button
          onClick={onOpenContact}
          className="hover:text-emerald-200 text-emerald-50 opacity-90 transition-colors whitespace-nowrap"
        >
          Contact Us
        </button>

        <button
          onClick={onOpenFeedback}
          className="hover:text-emerald-200 text-emerald-50 opacity-90 transition-colors whitespace-nowrap"
        >
          Feedback
        </button>

        <button
          onClick={() => onNavigate('carpool')}
          className={`hover:text-emerald-200 transition-colors whitespace-nowrap ${
            activeTab === 'carpool'
              ? 'font-bold underline underline-offset-2 text-white'
              : 'text-emerald-50 opacity-90'
          }`}
        >
          Carpooling
        </button>
      </nav>

      {/* Social Media Icons */}
      <div className="flex items-center gap-1.5 shrink-0 pl-1">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-4 h-4 rounded-full border border-white/40 flex items-center justify-center text-[10px] hover:bg-white hover:text-[#00875a] transition-colors"
          title="Facebook"
        >
          <span className="font-bold leading-none -mt-0.5">f</span>
        </a>

        <a
          href="https://x.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-4 h-4 rounded-full border border-white/40 flex items-center justify-center text-[9px] hover:bg-white hover:text-[#00875a] transition-colors font-bold"
          title="X / Twitter"
        >
          <span>𝕏</span>
        </a>

        <a
          href="https://youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-4 h-4 rounded-full border border-white/40 flex items-center justify-center text-[8px] hover:bg-white hover:text-[#00875a] transition-colors"
          title="YouTube"
        >
          <span>▶</span>
        </a>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-4 h-4 rounded-full border border-white/40 flex items-center justify-center text-[9px] hover:bg-white hover:text-[#00875a] transition-colors"
          title="Instagram"
        >
          <span className="font-bold leading-none">📷</span>
        </a>
      </div>
    </div>
  );
}
