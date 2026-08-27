import React from 'react';

export default function HeroIllustration() {
  return (
    <div className="relative w-full h-36 sm:h-40 overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-sky-950 select-none">
      {/* Perspective Graphic Container */}
      <svg
        viewBox="0 0 400 160"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Water gradient */}
          <linearGradient id="waterGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00b4d8" />
            <stop offset="60%" stopColor="#0077b6" />
            <stop offset="100%" stopColor="#03045e" />
          </linearGradient>

          {/* Road gradient */}
          <linearGradient id="roadGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>

        {/* Sky / Horizon backdrop */}
        <rect width="400" height="160" fill="#f8fafc" />

        {/* Top Asphalt Road with Perspective */}
        <polygon points="120,0 400,0 400,100 240,75" fill="#334155" />
        <polygon points="135,0 400,0 400,90 250,70" fill="#475569" />

        {/* Road lane markings */}
        <line x1="280" y1="20" x2="380" y2="40" stroke="#f1f5f9" strokeWidth="2.5" strokeDasharray="10 8" />

        {/* Sleek Modern Car on Highway */}
        <g transform="translate(265, 30) scale(0.7)">
          {/* Car Body */}
          <path
            d="M 10 32 C 18 20, 35 15, 60 14 C 95 14, 115 22, 130 30 C 135 34, 135 42, 125 44 C 100 46, 30 46, 12 42 Z"
            fill="#1e293b"
          />
          {/* Roof & Windshield */}
          <path
            d="M 38 18 C 50 8, 80 8, 95 18 Z"
            fill="#0f172a"
            stroke="#94a3b8"
            strokeWidth="0.8"
          />
          {/* Wheels */}
          <circle cx="35" cy="40" r="10" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="108" cy="40" r="10" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
          {/* Headlights glow */}
          <polygon points="128,34 165,30 165,42 128,38" fill="url(#waterGrad)" opacity="0.3" />
        </g>

        {/* Middle Concrete Transit Chute / Pier Divider */}
        <polygon points="180,60 270,75 220,160 120,160" fill="#94a3b8" />
        <polygon points="190,62 265,74 215,160 140,160" fill="#cbd5e1" />

        {/* Futuristic eVTOL / Pod Hover Craft */}
        <g transform="translate(195, 60) scale(0.65)">
          <ellipse cx="40" cy="20" rx="35" ry="12" fill="#ffffff" stroke="#0284c7" strokeWidth="1.5" />
          <ellipse cx="40" cy="18" rx="20" ry="6" fill="#38bdf8" opacity="0.7" />
          <polygon points="15,20 0,26 5,16" fill="#0284c7" />
          <polygon points="65,20 80,26 75,16" fill="#0284c7" />
        </g>

        {/* Bottom Turquoise Water & Backwater Riverway */}
        <polygon points="0,0 120,0 220,160 0,160" fill="url(#waterGrad)" />

        {/* Speed Boat Wake Ripples */}
        <path
          d="M 70,80 Q 40,110 0,120 M 130,85 Q 160,110 180,150"
          stroke="#e0f2fe"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* Speedboat Body */}
        <g transform="translate(60, 65) rotate(22) scale(0.85)">
          <path
            d="M 0 20 C 15 5, 45 0, 75 5 C 85 8, 90 16, 85 24 C 65 30, 25 30, 0 20 Z"
            fill="#334155"
          />
          <path
            d="M 20 10 C 35 3, 60 5, 65 10 C 55 18, 30 18, 20 10 Z"
            fill="#e2e8f0"
          />
          <ellipse cx="55" cy="12" rx="10" ry="4" fill="#0284c7" />
        </g>

        {/* Wooden Jetty Pier on left */}
        <polygon points="0,75 50,70 40,82 0,88" fill="#78350f" opacity="0.9" />
        <line x1="10" y1="75" x2="8" y2="86" stroke="#451a03" strokeWidth="1.5" />
        <line x1="25" y1="73" x2="23" y2="84" stroke="#451a03" strokeWidth="1.5" />
        <line x1="40" y1="71" x2="38" y2="82" stroke="#451a03" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
