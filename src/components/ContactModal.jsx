import React from 'react';
import {
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  ExternalLink,
  MessageCircle
} from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 border border-slate-200 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#0066ff] flex items-center justify-center">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 font-malayalam">പോയി വരാം സഹായ കേന്ദ്രം</h3>
            <p className="text-xs text-slate-500">Customer Support & Helpline</p>
          </div>
        </div>

        <div className="space-y-3 text-xs">
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80 flex items-start gap-3">
            <Phone className="w-4 h-4 text-[#0066ff] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900">24x7 Transit Helpline</p>
              <p className="text-slate-500 text-[11px]">Toll-Free Assistance</p>
              <a href="tel:18004251234" className="text-[#0066ff] font-extrabold mt-0.5 inline-block text-sm hover:underline">
                1800-425-1234
              </a>
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80 flex items-start gap-3">
            <MessageCircle className="w-4 h-4 text-[#00875a] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900">WhatsApp Live Chat</p>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00875a] font-bold mt-0.5 inline-block text-xs hover:underline flex items-center gap-1"
              >
                <span>+91 98765 43210</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80 flex items-start gap-3">
            <Mail className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900">Email Inquiries</p>
              <a href="mailto:support@poivaram.kerala.gov.in" className="text-sky-600 font-semibold hover:underline">
                support@poivaram.in
              </a>
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80 flex items-start gap-3">
            <MapPin className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900">Transit HQ</p>
              <p className="text-slate-600">Tinker Space, Kalamassery, Kochi</p>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-2 border-t border-slate-100">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
