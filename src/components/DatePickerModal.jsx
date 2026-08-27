import React from 'react';
import { X, Calendar as CalIcon, Check } from 'lucide-react';

export default function DatePickerModal({ isOpen, onClose, selectedDate, onSelectDate }) {
  if (!isOpen) return null;

  const dates = [
    'Tue, 25 Aug',
    'Wed, 26 Aug',
    'Thu, 27 Aug',
    'Fri, 28 Aug',
    'Sat, 29 Aug',
    'Sun, 30 Aug',
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xs w-full p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <CalIcon className="w-4 h-4 text-[#0066ff]" />
            <h3 className="text-sm font-bold text-slate-900">Select Journey Date</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-1.5">
          {dates.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                onSelectDate(d);
                onClose();
              }}
              className={`w-full p-2.5 rounded-xl text-xs font-semibold text-left flex items-center justify-between transition-colors ${
                selectedDate === d
                  ? 'bg-[#0066ff] text-white shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
              }`}
            >
              <span>{d}</span>
              {selectedDate === d && <Check className="w-3.5 h-3.5 text-white" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
