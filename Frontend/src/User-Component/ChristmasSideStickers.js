import React from 'react';

const STICKER_PRESETS = {
    about: [
        {
            src: '/santa-whatsapp-msg.webp',
            fetchPriority: 'high',
            className: 'hidden md:block absolute top-8 lg:top-10 left-3 md:left-6 lg:left-10 xl:left-14 w-20 sm:w-24 lg:w-32 h-auto -rotate-3 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-gifts.webp',
            fetchPriority: 'high',
            className: 'hidden md:block absolute top-14 lg:top-16 right-3 md:right-6 lg:right-12 xl:right-16 w-16 lg:w-24 h-auto rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-wreath.webp',
            className: 'hidden 2xl:block absolute top-[23%] left-4 w-24 h-auto -rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-tree.webp',
            className: 'hidden xl:block absolute top-[33%] right-4 2xl:right-6 w-20 2xl:w-24 h-auto -rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-candy.webp',
            className: 'hidden xl:block absolute top-[45%] left-4 2xl:left-7 w-16 2xl:w-20 h-auto rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-lantern.webp',
            className: 'hidden xl:block absolute top-[54%] right-4 2xl:right-7 w-20 2xl:w-24 h-auto rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-stocking.webp',
            className: 'hidden xl:block absolute top-[66%] left-4 2xl:left-7 w-16 2xl:w-20 h-auto -rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-sign.webp',
            className: 'hidden xl:block absolute top-[75%] right-3 2xl:right-6 w-24 2xl:w-28 h-auto rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-bell.webp',
            className: 'hidden lg:block absolute top-[83%] left-4 lg:left-7 w-16 lg:w-20 h-auto -rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-holly.webp',
            className: 'hidden lg:block absolute top-[87%] right-4 lg:right-7 w-16 lg:w-20 h-auto rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-bauble.webp',
            className: 'hidden md:block absolute top-[93%] left-5 lg:left-10 w-14 lg:w-20 h-auto -rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-star.webp',
            className: 'hidden md:block absolute top-[94%] right-24 lg:right-28 w-14 lg:w-16 h-auto rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
    ],
    subscriptions: [
        {
            src: '/sticker-gifts.webp',
            fetchPriority: 'high',
            className: 'hidden md:block absolute top-14 lg:top-16 right-3 md:right-6 lg:right-12 xl:right-16 w-16 lg:w-24 h-auto rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-wreath.webp',
            className: 'hidden 2xl:block absolute top-[24%] left-4 w-24 h-auto -rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-tree.webp',
            className: 'hidden xl:block absolute top-[34%] right-4 2xl:right-6 w-20 2xl:w-24 h-auto -rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-candy.webp',
            className: 'hidden xl:block absolute top-[48%] left-4 2xl:left-7 w-16 2xl:w-20 h-auto rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-lantern.webp',
            className: 'hidden xl:block absolute top-[60%] right-4 2xl:right-7 w-20 2xl:w-24 h-auto rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-stocking.webp',
            className: 'hidden xl:block absolute top-[72%] left-4 2xl:left-7 w-16 2xl:w-20 h-auto -rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-bell.webp',
            className: 'hidden lg:block absolute top-[82%] left-4 lg:left-7 w-16 lg:w-20 h-auto -rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-holly.webp',
            className: 'hidden lg:block absolute top-[84%] right-4 lg:right-7 w-16 lg:w-20 h-auto rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-bauble.webp',
            className: 'hidden md:block absolute top-[93%] left-5 lg:left-10 w-14 lg:w-20 h-auto -rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-star.webp',
            className: 'hidden md:block absolute top-[94%] right-24 lg:right-28 w-14 lg:w-16 h-auto rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
    ],
    contact: [
        {
            src: '/sticker-snowman.webp',
            fetchPriority: 'high',
            className: 'hidden md:block absolute top-12 lg:top-14 left-3 md:left-6 lg:left-12 xl:left-16 w-16 lg:w-24 h-auto -scale-x-100 -rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-gifts.webp',
            fetchPriority: 'high',
            className: 'hidden md:block absolute top-14 lg:top-16 right-3 md:right-6 lg:right-12 xl:right-16 w-16 lg:w-24 h-auto rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-candy.webp',
            className: 'hidden 2xl:block absolute top-[35%] left-5 w-16 2xl:w-20 h-auto rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-tree.webp',
            className: 'hidden xl:block absolute top-[40%] right-4 2xl:right-7 w-20 2xl:w-24 h-auto -rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-lantern.webp',
            className: 'hidden lg:block absolute top-[63%] right-4 lg:right-7 w-16 lg:w-24 h-auto rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-bell.webp',
            className: 'hidden md:block absolute top-[82%] left-4 lg:left-8 w-14 lg:w-20 h-auto -rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-holly.webp',
            className: 'hidden md:block absolute top-[84%] right-4 lg:right-8 w-14 lg:w-20 h-auto rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-bauble.webp',
            className: 'hidden md:block absolute top-[92%] left-5 lg:left-10 w-14 lg:w-20 h-auto -rotate-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
        {
            src: '/sticker-star.webp',
            className: 'hidden md:block absolute top-[93%] right-24 lg:right-28 w-14 lg:w-16 h-auto rotate-12 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]',
        },
    ],
};

/**
 * Renders staggered die-cut Christmas stickers along the left and right page margins.
 */
export function ChristmasSideStickers({ variant = 'about' }) {
    const stickers = STICKER_PRESETS[variant] || STICKER_PRESETS.about;

    return (
        <div className="pointer-events-none select-none z-[12]" aria-hidden="true">
            {stickers.map((sticker) => (
                <img
                    key={`${variant}-${sticker.src}`}
                    src={sticker.src}
                    alt=""
                    fetchPriority={sticker.fetchPriority}
                    decoding="async"
                    className={sticker.className}
                />
            ))}
        </div>
    );
}

/**
 * Renders the die-cut Santa hat sticker perched above a hero heading letter.
 */
export function ChristmasHeroHat({ children, hatClassName, hatStyle, hatSrc = '/sticker-hat.webp' }) {
    return (
        <span className="relative inline-block">
            <img
                src={hatSrc}
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                decoding="async"
                style={hatStyle}
                className={
                    hatClassName ||
                    'pointer-events-none select-none absolute bottom-[calc(100%-15px)] sm:bottom-[calc(100%-22px)] md:bottom-[calc(100%-33px)] left-1/2 -translate-x-[64%] w-7 sm:w-10 md:w-[52px] max-w-none h-auto rotate-[6deg] drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)] z-20'
                }
            />
            {children}
        </span>
    );
}

const STAR_FACET_COLORS = [
    '#E2A32E', // 0: top-right slope
    '#F5C952', // 1: upper-right top slope
    '#8E580C', // 2: upper-right bottom slope
    '#C48519', // 3: lower-right top slope
    '#FCE181', // 4: lower-right bottom slope
    '#FFF1B0', // 5: lower-left bottom slope
    '#9A6010', // 6: lower-left outer slope
    '#B87B14', // 7: upper-left bottom slope
    '#F7CC5A', // 8: upper-left top slope
    '#FFF4BE', // 9: top-left sunlit slope
];

const HANGING_STARS_LAYOUT = [
    { x: 34, y: 112, r: 22, stringTop: 0 },
    { x: 74, y: 174, r: 19, stringTop: 0 },
    { x: 116, y: 134, r: 21, stringTop: 0 },
    { x: 158, y: 204, r: 22, stringTop: 0 },
    { x: 196, y: 154, r: 20, stringTop: 0 },
];

function getBevelStarFacets(cx, cy, outerR) {
    const innerR = outerR * 0.41;
    const pts = [];
    for (let i = 0; i < 10; i++) {
        const angle = (-Math.PI / 2) + (i * Math.PI) / 5;
        const radius = i % 2 === 0 ? outerR : innerR;
        pts.push([
            +(cx + radius * Math.cos(angle)).toFixed(2),
            +(cy + radius * Math.sin(angle)).toFixed(2),
        ]);
    }
    return pts.map((p, idx) => {
        const next = pts[(idx + 1) % 10];
        return `${cx},${cy} ${p[0]},${p[1]} ${next[0]},${next[1]}`;
    });
}

/**
 * Renders crisp 3D bevelled golden hanging stars (zero background halo) in top-left and top-right corners of auth pages.
 */
export function AuthCornerWelcomeBadges({ show = true, wideCard = false }) {
    const visibilityClass = wideCard ? 'hidden lg:block' : 'hidden sm:block';

    return (
        <>
            {[
                { posClass: 'left-3 sm:left-6', mirrorClass: '', gradId: 'goldStringGradLeft' },
                { posClass: 'right-3 sm:right-6', mirrorClass: '-scale-x-100', gradId: 'goldStringGradRight' },
            ].map(({ posClass, mirrorClass, gradId }) => (
                <div
                    key={posClass}
                    className={`${visibilityClass} fixed top-[70px] sm:top-[76px] ${posClass} z-[5] pointer-events-none select-none transition-all duration-700 ease-out`}
                    style={{
                        opacity: show ? 1 : 0,
                        transform: show ? 'translateY(0)' : 'translateY(-8px)',
                    }}
                    aria-hidden="true"
                >
                    <svg
                        viewBox="0 0 230 240"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className={`w-36 md:w-44 lg:w-52 h-auto overflow-visible drop-shadow-[0_4px_10px_rgba(250,204,21,0.3)] ${mirrorClass}`}
                    >
                        <defs>
                            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="190" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#D97706" stopOpacity="0.85" />
                                <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.95" />
                            </linearGradient>
                        </defs>
                        {HANGING_STARS_LAYOUT.map((star, idx) => {
                            const topTipY = star.y - star.r;
                            const facets = getBevelStarFacets(star.x, star.y, star.r);
                            return (
                                <g key={idx}>
                                    <line
                                        x1={star.x}
                                        y1={star.stringTop}
                                        x2={star.x}
                                        y2={topTipY - 2}
                                        stroke={`url(#${gradId})`}
                                        strokeWidth="1.4"
                                    />
                                    <circle
                                        cx={star.x}
                                        cy={topTipY - 1.5}
                                        r="2"
                                        stroke="#FDE68A"
                                        strokeWidth="1"
                                        fill="none"
                                    />
                                    {facets.map((points, fIdx) => (
                                        <polygon
                                            key={fIdx}
                                            points={points}
                                            fill={STAR_FACET_COLORS[fIdx]}
                                            stroke={STAR_FACET_COLORS[fIdx]}
                                            strokeWidth="0.35"
                                            strokeLinejoin="round"
                                        />
                                    ))}
                                </g>
                            );
                        })}
                    </svg>
                </div>
            ))}
        </>
    );
}

/**
 * Renders a 3D creamy melting snow cap with animated falling droplets along a card's top edge.
 */
export function CardMeltingSnowCap({ idPrefix }) {
    const desktopSnowPath =
        'M 2,34 C 1,14 15,5 46,5 C 140,5 220,3 310,6 C 410,9 495,10 595,6 C 695,2 785,6 885,8 C 985,10 1070,4 1154,5 C 1185,5 1199,14 1198,34 C 1197,44 1190,48 1182,44 C 1176,41 1178,30 1170,26 C 1152.6,26 1146.8,44 1142,44 C 1135.9,44 1128.3,22 1106,22 C 1078.7,22 1069.5,50 1062,50 C 1054.2,50 1044.5,22 1016,22 C 982.5,22 971.2,61 962,61 C 952.8,61 941.5,24 908,24 C 879.5,24 869.8,40 862,40 C 854.2,40 844.5,22 816,22 C 780.0,22 767.9,66 758,66 C 748.1,66 736.0,22 700,22 C 662.8,22 666.4,42 640,42 C 613.6,42 617.2,24 580,24 C 541.6,24 528.5,56 518,56 C 508.5,56 496.7,22 462,22 C 424.8,22 428.4,35 402,35 C 374.7,35 378.4,23 340,23 C 307.8,23 296.8,46 288,46 C 279.5,46 269.0,22 238,22 C 203.3,22 206.6,37 182,37 C 156.5,37 160.0,22 124,22 C 93.0,22 82.5,42 74,42 C 66.5,42 57.3,26 30,26 C 18,30 18,42 12,45 C 5,47 2,42 2,34 Z';
    const mobileSnowPath =
        'M 2,30 C 1,12 14,4 42,4 C 125,4 185,2 255,5 C 330,8 395,3 458,4 C 486,4 499,12 498,30 C 497,39 491,43 484,40 C 479,38 480,28 472,24 C 449.7,24 442.1,42 436,42 C 429.2,42 420.8,21 396,21 C 366.2,21 356.2,52 348,52 C 339.5,52 329.0,21 298,21 C 265.8,21 268.9,38 246,38 C 223.1,38 226.2,21 194,21 C 161.8,21 150.8,54 142,54 C 133.5,54 123.0,21 92,21 C 67.2,21 58.8,40 52,40 C 47.6,40 42.1,24 26,24 C 16,28 16,38 10,41 C 5,43 2,38 2,30 Z';

    return (
        <div
            className="absolute -top-3 sm:-top-4 -inset-x-1.5 !mt-0 h-[52px] sm:h-[60px] pointer-events-none z-20 select-none overflow-visible"
            aria-hidden="true"
        >
            <svg
                viewBox="0 0 1200 72"
                preserveAspectRatio="none"
                className="hidden sm:block w-full h-full overflow-visible drop-shadow-[0_6px_10px_rgba(0,0,0,0.58)]"
            >
                <defs>
                    <linearGradient id={`${idPrefix}SnowCreamGradD`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="40%" stopColor="#F4F8FC" />
                        <stop offset="78%" stopColor="#E3EEF6" />
                        <stop offset="100%" stopColor="#C9DBE9" />
                    </linearGradient>
                    <radialGradient id={`${idPrefix}SnowBulbGlowD`} cx="40%" cy="35%" r="60%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                        <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.38" />
                        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                    </radialGradient>
                    <filter id={`${idPrefix}SnowBlurSoftD`} x="-10%" y="-25%" width="120%" height="150%">
                        <feGaussianBlur stdDeviation="2.6" />
                    </filter>
                    <filter id={`${idPrefix}SnowBlurRimD`} x="-10%" y="-25%" width="120%" height="150%">
                        <feGaussianBlur stdDeviation="3.8" />
                    </filter>
                    <clipPath id={`${idPrefix}SnowClipD`}>
                        <path d={desktopSnowPath} />
                    </clipPath>
                </defs>
                <path d={desktopSnowPath} fill={`url(#${idPrefix}SnowCreamGradD)`} />
                <g clipPath={`url(#${idPrefix}SnowClipD)`}>
                    <path
                        d={desktopSnowPath}
                        fill="none"
                        stroke="#9AB5CC"
                        strokeWidth="7.5"
                        opacity="0.52"
                        filter={`url(#${idPrefix}SnowBlurRimD)`}
                    />
                    <path
                        d="M 40,9 C 145,8 225,7 320,10 C 430,13 520,11 630,8 C 745,6 840,12 940,10 C 1030,8 1100,7 1158,9"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="8"
                        strokeLinecap="round"
                        opacity="0.95"
                        filter={`url(#${idPrefix}SnowBlurSoftD)`}
                    />
                    <ellipse cx="286" cy="36" rx="6" ry="8" fill={`url(#${idPrefix}SnowBulbGlowD)`} />
                    <ellipse cx="515" cy="43" rx="7" ry="11" fill={`url(#${idPrefix}SnowBulbGlowD)`} />
                    <ellipse cx="755" cy="50" rx="8" ry="13" fill={`url(#${idPrefix}SnowBulbGlowD)`} />
                    <ellipse cx="959" cy="47" rx="7.5" ry="12" fill={`url(#${idPrefix}SnowBulbGlowD)`} />
                    <ellipse cx="1059" cy="39" rx="6.5" ry="9" fill={`url(#${idPrefix}SnowBulbGlowD)`} />
                </g>
            </svg>

            <svg
                viewBox="0 0 500 68"
                preserveAspectRatio="none"
                className="block sm:hidden w-full h-full overflow-visible drop-shadow-[0_5px_8px_rgba(0,0,0,0.55)]"
            >
                <defs>
                    <linearGradient id={`${idPrefix}SnowCreamGradM`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="42%" stopColor="#F4F8FC" />
                        <stop offset="80%" stopColor="#E3EEF6" />
                        <stop offset="100%" stopColor="#C9DBE9" />
                    </linearGradient>
                    <radialGradient id={`${idPrefix}SnowBulbGlowM`} cx="40%" cy="35%" r="60%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                        <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.38" />
                        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                    </radialGradient>
                    <filter id={`${idPrefix}SnowBlurSoftM`} x="-10%" y="-25%" width="120%" height="150%">
                        <feGaussianBlur stdDeviation="2.2" />
                    </filter>
                    <filter id={`${idPrefix}SnowBlurRimM`} x="-10%" y="-25%" width="120%" height="150%">
                        <feGaussianBlur stdDeviation="3.2" />
                    </filter>
                    <clipPath id={`${idPrefix}SnowClipM`}>
                        <path d={mobileSnowPath} />
                    </clipPath>
                </defs>
                <path d={mobileSnowPath} fill={`url(#${idPrefix}SnowCreamGradM)`} />
                <g clipPath={`url(#${idPrefix}SnowClipM)`}>
                    <path
                        d={mobileSnowPath}
                        fill="none"
                        stroke="#9AB5CC"
                        strokeWidth="6.5"
                        opacity="0.52"
                        filter={`url(#${idPrefix}SnowBlurRimM)`}
                    />
                    <path
                        d="M 38,8 C 130,7 210,6 300,9 C 375,11 425,7 462,8"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                        opacity="0.95"
                        filter={`url(#${idPrefix}SnowBlurSoftM)`}
                    />
                    <ellipse cx="140" cy="40" rx="6.5" ry="10" fill={`url(#${idPrefix}SnowBulbGlowM)`} />
                    <ellipse cx="346" cy="39" rx="6.5" ry="9.5" fill={`url(#${idPrefix}SnowBulbGlowM)`} />
                </g>
            </svg>

            {[
                { left: '43.1%', delay: '0s', dur: '3.4s' },
                { left: '63.1%', delay: '1.1s', dur: '3.7s' },
                { left: '80.1%', delay: '0.5s', dur: '3.3s' },
            ].map((drop, idx) => (
                <span
                    key={idx}
                    className="absolute top-11 sm:top-13 w-1 h-1.5 rounded-full bg-gradient-to-b from-white to-sky-200 shadow-[0_0_5px_rgba(255,255,255,0.75)]"
                    style={{
                        left: drop.left,
                        animation: `gyMeltDrop ${drop.dur} ease-in infinite`,
                        animationDelay: drop.delay,
                    }}
                />
            ))}
        </div>
    );
}
