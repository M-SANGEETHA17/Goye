import React from "react";

/**
 * SantaHuggingAvatar
 * Unique 3D Santa Claus sitting on top of the chatbot avatar
 * and holding the circular frame with both hands!
 * Features:
 * - 3D Santa with red suit, fluffy white beard, red hat, black boots & gloves
 * - Dangling legs on both sides
 * - Hands visibly gripping the circular avatar border
 * - Glowing golden stars, Christmas bells, snowflakes & sparkles
 * - Soft red & golden glow
 * - Gentle floating & bouncing animation
 */
export default function SantaHuggingAvatar({ size = "large" }) {
  const isLarge = size === "large";

  return (
    <div 
      className={`absolute left-1/2 -translate-x-1/2 pointer-events-none select-none z-30 ${
        isLarge 
          ? "-top-8 sm:-top-10 w-[95px] sm:w-[115px] h-[65px] sm:h-[75px]" 
          : "-top-6 sm:-top-7 w-[70px] sm:w-[82px] h-[48px] sm:h-[56px]"
      }`}
      style={{
        animation: "gySantaHugBounce 3.4s ease-in-out infinite",
        transformOrigin: "bottom center",
      }}
    >
      <style>{`
        @keyframes gySantaHugBounce {
          0%, 100% {
            transform: translateX(-50%) translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateX(-50%) translateY(-3.5px) rotate(1.2deg);
          }
        }
        @keyframes gyHugParticleFloat {
          0%, 100% { transform: translateY(0px) scale(0.9); opacity: 0.7; }
          50% { transform: translateY(-3px) scale(1.1); opacity: 1; }
        }
        @keyframes gyFlakeGlow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.95; }
        }
      `}</style>

      {/* Ambient Red and Golden Festive Glow behind Santa */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-t from-red-600/30 via-amber-400/20 to-transparent blur-md -z-10" />

      {/* Floating Sparkles, Bells & Snowflakes around Santa */}
      {/* Golden Star (Top Left) */}
      <span 
        className="absolute -top-1 left-1 text-[10px] sm:text-xs text-yellow-300 pointer-events-none drop-shadow-[0_0_6px_#facc15]"
        style={{ animation: "gyHugParticleFloat 2.8s ease-in-out infinite 0.2s" }}
      >
        ✨
      </span>

      {/* Snowflake (Top Right) */}
      <span 
        className="absolute -top-1.5 right-1.5 text-[9px] sm:text-[11px] text-cyan-200 pointer-events-none drop-shadow-[0_0_6px_rgba(200,240,255,0.9)]"
        style={{ animation: "gyHugParticleFloat 3.2s ease-in-out infinite 0.8s" }}
      >
        ❄️
      </span>

      {/* Christmas Bell (Right side) */}
      <span 
        className="absolute top-4 -right-1 text-[9px] sm:text-[11px] pointer-events-none drop-shadow-[0_0_6px_#fde047]"
        style={{ animation: "gyHugParticleFloat 3s ease-in-out infinite 0.5s" }}
      >
        🔔
      </span>

      {/* Tiny Sparkle (Left side) */}
      <span 
        className="absolute top-5 -left-1 text-[8px] sm:text-[10px] text-amber-200 pointer-events-none drop-shadow-[0_0_4px_#fde047]"
        style={{ animation: "gyHugParticleFloat 2.6s ease-in-out infinite 1.1s" }}
      >
        ⭐
      </span>

      {/* 3D Santa Character SVG (Sitting & Grasping the circular frame!) */}
      <svg
        viewBox="0 0 120 75"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
      >
        <defs>
          <linearGradient id="hugSantaRed" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF4B4B" />
            <stop offset="60%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
          <linearGradient id="hugGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#EAB308" />
          </linearGradient>
          <linearGradient id="hugBootBlack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#27272A" />
            <stop offset="100%" stopColor="#09090B" />
          </linearGradient>
        </defs>

        {/* 1. Dangling Left Leg & Boot (Dangles on left side of the top curve) */}
        <g id="left-leg">
          <rect x="22" y="34" width="8" height="15" rx="3" fill="#DC2626" transform="rotate(15 22 34)" />
          {/* White fur cuff */}
          <rect x="20" y="44" width="11" height="4.5" rx="2" fill="#FFFFFF" transform="rotate(15 20 44)" />
          {/* Black Boot */}
          <path d="M19 47 C 19 44, 30 44, 30 47 L 31 54 L 16 54 C 16 51, 19 49, 19 47 Z" fill="url(#hugBootBlack)" transform="rotate(15 19 47)" />
          {/* Boot highlight */}
          <ellipse cx="23" cy="52" rx="2" ry="1.2" fill="#71717A" />
        </g>

        {/* 2. Dangling Right Leg & Boot (Dangles on right side of the top curve) */}
        <g id="right-leg">
          <rect x="88" y="34" width="8" height="15" rx="3" fill="#DC2626" transform="rotate(-15 88 34)" />
          {/* White fur cuff */}
          <rect x="87" y="44" width="11" height="4.5" rx="2" fill="#FFFFFF" transform="rotate(-15 87 44)" />
          {/* Black Boot */}
          <path d="M88 47 C 88 44, 99 44, 99 47 L 102 54 L 87 54 C 87 51, 88 49, 88 47 Z" fill="url(#hugBootBlack)" transform="rotate(-15 88 47)" />
          {/* Boot highlight */}
          <ellipse cx="95" cy="52" rx="2" ry="1.2" fill="#71717A" />
        </g>

        {/* 3. Santa Chubby Torso / Red Coat (Peeking from behind the circle rim) */}
        <ellipse cx="60" cy="45" rx="26" ry="18" fill="url(#hugSantaRed)" />

        {/* White Coat Trim */}
        <path d="M57 32 L 63 32 L 63 52 L 57 52 Z" fill="#FFFFFF" opacity="0.9" />

        {/* 4. Fluffy Cloud Beard */}
        <path
          d="M38 27 C 34 38, 38 52, 60 54 C 82 52, 86 38, 82 27 C 78 29, 74 31, 60 31 C 46 31, 42 29, 38 27 Z"
          fill="#FFFFFF"
          stroke="#F1F5F9"
          strokeWidth="1"
        />
        <circle cx="43" cy="38" r="6" fill="#FFFFFF" />
        <circle cx="53" cy="45" r="7" fill="#FFFFFF" />
        <circle cx="67" cy="45" r="7" fill="#FFFFFF" />
        <circle cx="77" cy="38" r="6" fill="#FFFFFF" />

        {/* 5. Cute Chubby Peach Face */}
        <circle cx="60" cy="24" r="14" fill="#FFDFC4" />

        {/* Rosy Blushing Cheeks */}
        <circle cx="49" cy="27" r="3.5" fill="#FF85A2" opacity="0.8" />
        <circle cx="71" cy="27" r="3.5" fill="#FF85A2" opacity="0.8" />

        {/* Happy Anime Smiling Eyes (^_^) */}
        <path d="M47 22 Q 51 18 55 22" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M65 22 Q 69 18 73 22" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" fill="none" />

        {/* Cute Red Button Nose */}
        <circle cx="60" cy="25" r="2.8" fill="#F87171" />

        {/* Fluffy White Mustache */}
        <path d="M60 27 Q 52 26 47 30 Q 54 33 60 29" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.8" />
        <path d="M60 27 Q 68 26 73 30 Q 66 33 60 29" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.8" />

        {/* 6. Traditional Red Santa Hat (Tilted with Bouncing Pom-Pom) */}
        <path d="M44 16 C 46 2, 74 2, 76 16 Z" fill="url(#hugSantaRed)" />
        {/* Drooping Hat Tip */}
        <path d="M73 9 Q 88 12 86 23" stroke="url(#hugSantaRed)" strokeWidth="8.5" strokeLinecap="round" fill="none" />
        {/* Fluffy Pom-Pom */}
        <circle cx="86" cy="25" r="5.5" fill="#FFFFFF" stroke="#F1F5F9" strokeWidth="1" />
        {/* Hat Fur Rim */}
        <rect x="41" y="13" width="38" height="7.5" rx="3.75" fill="#FFFFFF" stroke="#F1F5F9" strokeWidth="0.8" />

        {/* 7. VISIBLE HANDS GRASPING THE CIRCULAR FRAME (Forefront Layer!) */}
        {/* Left Arm & Black Glove grasping the rim */}
        <g id="left-hand-grip">
          {/* Red Arm reaching forward */}
          <path d="M40 38 Q 36 44 34 50" stroke="url(#hugSantaRed)" strokeWidth="8.5" strokeLinecap="round" />
          {/* White Fur Wrist Trim */}
          <rect x="29" y="46" width="11" height="4.5" rx="2" fill="#FFFFFF" />
          {/* Black Gloved Paws/Hand curled OVER the frame border */}
          <ellipse cx="34" cy="53" rx="5.5" ry="4.5" fill="url(#hugBootBlack)" stroke="#3F3F46" strokeWidth="1" />
          {/* Glove thumb grip highlight */}
          <circle cx="37" cy="51" r="2.2" fill="#27272A" />
        </g>

        {/* Right Arm & Black Glove grasping the rim */}
        <g id="right-hand-grip">
          {/* Red Arm reaching forward */}
          <path d="M80 38 Q 84 44 86 50" stroke="url(#hugSantaRed)" strokeWidth="8.5" strokeLinecap="round" />
          {/* White Fur Wrist Trim */}
          <rect x="80" y="46" width="11" height="4.5" rx="2" fill="#FFFFFF" />
          {/* Black Gloved Paws/Hand curled OVER the frame border */}
          <ellipse cx="86" cy="53" rx="5.5" ry="4.5" fill="url(#hugBootBlack)" stroke="#3F3F46" strokeWidth="1" />
          {/* Glove thumb grip highlight */}
          <circle cx="83" cy="51" r="2.2" fill="#27272A" />
        </g>
      </svg>
    </div>
  );
}
