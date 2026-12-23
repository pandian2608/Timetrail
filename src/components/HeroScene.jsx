// Cinematic hero backdrop drawn entirely in SVG (no external asset required).
export default function HeroScene({ bare = false }) {
  return (
    <svg className="hero-scene" viewBox="0 0 1440 720" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050912" />
          <stop offset=".55" stopColor="#0d1a33" />
          <stop offset="1" stopColor="#3a2a1a" />
        </linearGradient>
        <radialGradient id="hs-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe3a3" stopOpacity=".95" />
          <stop offset=".35" stopColor="#d6ad60" stopOpacity=".5" />
          <stop offset="1" stopColor="#d6ad60" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hs-blue" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#328dff" stopOpacity=".45" />
          <stop offset="1" stopColor="#328dff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="720" fill="url(#hs-sky)" />
      <circle cx="1080" cy="170" r="260" fill="url(#hs-blue)" />
      <circle cx="1080" cy="440" r="330" fill="url(#hs-sun)" />
      <g fill="#fff" opacity=".7">
        {Array.from({ length: 60 }, (_, i) => (
          <circle key={i} cx={(i * 241) % 1440} cy={(i * 97) % 340} r={(i % 3) * 0.5 + 0.6} opacity={0.3 + (i % 5) * 0.14} />
        ))}
      </g>
      <g className="hero-scene__rings" fill="none" stroke="#d6ad60" strokeOpacity=".35">
        <circle cx="1080" cy="300" r="120" />
        <circle cx="1080" cy="300" r="170" strokeDasharray="3 9" stroke="#328dff" />
        <circle cx="1080" cy="300" r="230" strokeOpacity=".2" />
      </g>
      {!bare && (
        <>
      {/* pyramids */}
      <path d="M880 620 L1010 440 L1140 620 Z" fill="#1a1612" />
      <path d="M1010 440 L1140 620 L1060 620 Z" fill="#0e0c0a" />
      <path d="M1090 620 L1180 500 L1270 620 Z" fill="#17120e" />
      {/* gopuram-style temple */}
      <g fill="#0c111d">
        <path d="M220 620 V520 H300 V620 Z" />
        <path d="M232 520 V480 H288 V520 Z" />
        <path d="M242 480 V448 H278 V480 Z" />
        <path d="M252 448 V424 H268 V448 Z" />
        <path d="M256 424 L260 404 L264 424 Z" />
      </g>
      {/* columns */}
      <g fill="#0a0f1a">
        {[360, 400, 440, 480, 520].map((x) => (
          <rect key={x} x={x} y="470" width="14" height="150" />
        ))}
        <rect x="348" y="456" width="188" height="14" />
        <path d="M344 456 L442 420 L540 456 Z" />
      </g>
        </>
      )}
      <path d="M0 620 Q360 590 720 616 T1440 604 V720 H0 Z" fill="#070b14" />
      <path d="M0 660 Q420 636 800 660 T1440 650 V720 H0 Z" fill="#050912" />
    </svg>
  )
}
