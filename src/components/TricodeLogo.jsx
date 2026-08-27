import React from 'react';

export default function TricodeLogo({ className = "h-9", isLarge = false, light = true }) {
  return (
    <div className={`flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 280 60"
        className={isLarge ? "w-72 h-auto" : "w-44 sm:w-48 h-auto"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Malayalam text "പോയ്‌ വരാം" */}
        <text
          x="10"
          y="38"
          fill={light ? "#ffffff" : "#0066ff"}
          fontSize="26"
          fontWeight="bold"
          fontFamily="'Noto Sans Malayalam', 'Manjari', sans-serif"
          letterSpacing="0.5"
        >
          പോയ്‌ വരാം
        </text>

        {/* Dotted looping flight trail */}
        <path
          d="M 12 48 C 25 55 45 42 35 30 C 28 20 5 30 20 52 C 40 62 100 45 150 46 C 175 46 200 40 220 32"
          stroke={light ? "#ffffff" : "#0066ff"}
          strokeWidth="2"
          strokeDasharray="3 3"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />

        {/* Airplane Icon */}
        <g transform="translate(216, 18) rotate(15)">
          <path
            d="M 0 10 L 14 6 L 14 0 L 17 0 L 19 6 L 27 7 L 27 9 L 19 10 L 17 18 L 13 18 L 14 11 L 0 11 Z"
            fill={light ? "#ffffff" : "#0066ff"}
          />
        </g>
      </svg>
    </div>
  );
}
