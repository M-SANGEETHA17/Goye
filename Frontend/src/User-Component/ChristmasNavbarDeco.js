import React from "react";

/**
 * ChristmasNavbarDeco
 * Adds:
 * 1. Santa Hat on top of Goye Logo
 * 2. Animated Colorful Twinkling Serial / Fairy Lights string hanging underneath the Navbar
 * 3. Cute Swinging Santa hanging from the wire with a gift box (exactly matching reference!)
 * 4. Interactive "Ho Ho Ho" greeting on hover/click
 */

export function SantaHat() {
  return (
    <div 
      className="absolute -top-4 sm:-top-[19px] left-1/2 -translate-x-[46%] pointer-events-none z-20 select-none drop-shadow-xl transition-transform duration-300 group-hover:scale-110"
      title="Merry Christmas from Goye!"
    >
      <svg
        viewBox="0 0 60 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-11 h-9 sm:w-12 sm:h-10 filter drop-shadow-[0_3px_6px_rgba(0,0,0,0.5)] animate-christmas-hat-tilt"
      >
        <defs>
          <linearGradient id="santaLogoRedGrad" x1="16" y1="6" x2="48" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF4D4D" />
            <stop offset="50%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
          <filter id="logoHatFurGlow" x="0" y="26" width="60" height="24" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="1.5" stdDeviation="1.2" floodColor="#000000" floodOpacity="0.3"/>
          </filter>
        </defs>

        {/* Hat Cone Body (Rich velvet red gracefully draped) */}
        <path
          d="M11 36 C 13 14, 25 6, 35 6 C 45 6, 56 12, 54 22 C 51 28, 44 32, 43 36 Z"
          fill="url(#santaLogoRedGrad)"
        />
        {/* Soft shadow fold */}
        <path
          d="M35 6 C 43 8, 49 14, 52 20 C 47 18, 40 12, 35 6 Z"
          fill="#7F1D1D"
          opacity="0.35"
        />

        {/* Fluffy Thick Fur Trim Rim resting snugly across the logo top crown */}
        <g filter="url(#logoHatFurGlow)">
          <rect
            x="8"
            y="32"
            width="40"
            height="11"
            rx="5.5"
            fill="#FFFFFF"
          />
          <circle cx="14" cy="37.5" r="5" fill="#F1F5F9" />
          <circle cx="22" cy="37" r="5.5" fill="#FFFFFF" />
          <circle cx="30" cy="37" r="5.5" fill="#FFFFFF" />
          <circle cx="38" cy="37" r="5.5" fill="#FFFFFF" />
          <circle cx="44" cy="37.5" r="5" fill="#F1F5F9" />
        </g>

        {/* Fluffy Pom Pom Drooping at Tip */}
        <g className="animate-christmas-pompom">
          <circle cx="53" cy="23" r="6.5" fill="#FFFFFF" filter="url(#logoHatFurGlow)" />
          <circle cx="52" cy="22" r="5" fill="#F8FAFC" />
          <circle cx="50.5" cy="20.5" r="2.5" fill="#FFFFFF" />
        </g>
      </svg>
    </div>
  );
}

export default function ChristmasNavbarDeco() {
  return (
    <style>{`
      @keyframes xHatTilt {
        0%, 100% { transform: rotate(-12deg); }
        50% { transform: rotate(-18deg); }
      }

      @keyframes xPomPom {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-1.5px) scale(1.08); }
      }

      .animate-christmas-hat-tilt {
        animation: xHatTilt 3.6s ease-in-out infinite;
        transform-origin: 35% 85%;
      }

      .animate-christmas-pompom {
        animation: xPomPom 2s ease-in-out infinite;
      }
    `}</style>
  );
}
