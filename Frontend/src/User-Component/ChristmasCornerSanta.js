import React, { useState } from "react";

/**
 * ChristmasCornerSanta
 * A cute 3D-styled floating Santa in the bottom corner
 * - Unobtrusive & responsive
 * - Gentle floating micro-animation
 * - Interactive festive greeting
 */
export default function ChristmasCornerSanta() {
  const [minimized, setMinimized] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);

  if (minimized) {
    return (
      <button
        onClick={() => setMinimized(false)}
        className="fixed bottom-4 right-4 z-40 bg-[#16A34A] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg border border-yellow-400/40 flex items-center gap-1.5 hover:scale-105 transition-all"
        title="Open Christmas Greeting"
      >
        <span>🎅</span>
        <span>Merry Christmas!</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 pointer-events-auto select-none">
      <style>{`
        @keyframes gySantaFloat {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-5px) rotate(2deg);
          }
        }
        .animate-corner-santa {
          animation: gySantaFloat 4s ease-in-out infinite;
        }
      `}</style>

      <div 
        className="relative group cursor-pointer animate-corner-santa"
        onMouseEnter={() => setShowGreeting(true)}
        onMouseLeave={() => setShowGreeting(false)}
        onClick={() => setShowGreeting(!showGreeting)}
      >
        {/* Festive Greeting Tooltip */}
        <div 
          className={`absolute -top-10 right-0 sm:right-2 bg-gradient-to-r from-red-600 to-red-700 text-white text-[11px] font-black px-3 py-1 rounded-full shadow-xl border border-yellow-400/50 whitespace-nowrap transition-all duration-300 pointer-events-none ${
            showGreeting ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-1 pointer-events-none"
          }`}
        >
          Merry Christmas from Goye! 🎄✨
          <div className="absolute -bottom-1 right-6 w-2 h-2 bg-red-700 rotate-45 border-r border-b border-yellow-400/50" />
        </div>

        {/* 3D-styled Cute Santa Graphic */}
        <div className="relative w-14 h-16 sm:w-16 sm:h-18 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]">
          <svg
            viewBox="0 0 100 110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full transition-transform duration-300 group-hover:scale-110"
          >
            <defs>
              <linearGradient id="cSantaRed" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF4B4B" />
                <stop offset="100%" stopColor="#B91C1C" />
              </linearGradient>
              <linearGradient id="cGiftGreen" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#22C55E" />
                <stop offset="100%" stopColor="#15803D" />
              </linearGradient>
              <linearGradient id="cGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="100%" stopColor="#EAB308" />
              </linearGradient>
            </defs>

            {/* Gift Sack behind Santa */}
            <circle cx="70" cy="74" r="20" fill="url(#cGiftGreen)" stroke="#14532D" strokeWidth="1" />
            <path d="M70 54 Q 72 50 76 54" stroke="url(#cGold)" strokeWidth="3" fill="none" />

            {/* Santa Body / Red Coat */}
            <ellipse cx="46" cy="72" rx="22" ry="18" fill="url(#cSantaRed)" />
            <ellipse cx="46" cy="85" rx="18" ry="4" fill="#FFFFFF" />

            {/* Belt & Buckle */}
            <rect x="25" y="70" width="42" height="6.5" rx="1" fill="#18181B" />
            <rect x="41" y="68" width="10" height="10" rx="1.5" fill="url(#cGold)" />
            <rect x="43" y="70" width="6" height="6" rx="1" fill="#18181B" />

            {/* Boots */}
            <rect x="32" y="86" width="9" height="10" rx="2" fill="#18181B" />
            <rect x="51" y="86" width="9" height="10" rx="2" fill="#18181B" />

            {/* Fluffy Beard */}
            <path
              d="M28 42 C 24 54, 28 72, 46 74 C 64 72, 68 54, 64 42 C 60 44, 56 46, 46 46 C 36 46, 32 44, 28 42 Z"
              fill="#FFFFFF"
            />
            <circle cx="32" cy="52" r="5" fill="#FFFFFF" />
            <circle cx="41" cy="62" r="6" fill="#FFFFFF" />
            <circle cx="51" cy="62" r="6" fill="#FFFFFF" />
            <circle cx="60" cy="52" r="5" fill="#FFFFFF" />

            {/* Face */}
            <circle cx="46" cy="38" r="13" fill="#FED7AA" />
            {/* Blushing cheeks */}
            <circle cx="36" cy="41" r="3" fill="#FB7185" opacity="0.7" />
            <circle cx="56" cy="41" r="3" fill="#FB7185" opacity="0.7" />
            {/* Smiling eyes */}
            <path d="M35 36 Q 38 33 42 36" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M50 36 Q 54 33 58 36" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            {/* Nose */}
            <circle cx="46" cy="39" r="2.5" fill="#F87171" />

            {/* Santa Hat */}
            <path d="M32 29 C 34 14, 58 14, 60 29 Z" fill="url(#cSantaRed)" />
            <path d="M58 20 Q 72 23 70 33" stroke="url(#cSantaRed)" strokeWidth="8" strokeLinecap="round" fill="none" />
            <circle cx="70" cy="35" r="5" fill="#FFFFFF" />
            <rect x="29" y="26" width="34" height="7" rx="3.5" fill="#FFFFFF" />

            {/* Waving Hand */}
            <path d="M60 62 Q 70 54 74 48" stroke="url(#cSantaRed)" strokeWidth="7" strokeLinecap="round" />
            <circle cx="74" cy="48" r="5" fill="#FFFFFF" />
          </svg>

          {/* Close / minimize button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMinimized(true);
            }}
            className="absolute -top-1 -right-1 w-4 h-4 bg-black/60 hover:bg-black text-white/80 rounded-full flex items-center justify-center text-[9px] opacity-0 group-hover:opacity-100 transition-opacity"
            title="Minimize"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}
