import { motion } from "framer-motion";

export function BirthdayCake() {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -10 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.3 }}
      className="relative mx-auto h-56 w-56 md:h-72 md:w-72"
    >
      <svg viewBox="0 0 240 240" className="h-full w-full drop-shadow-[0_20px_40px_oklch(0.55_0.13_245/0.3)]">
        {/* Plate */}
        <ellipse cx="120" cy="210" rx="100" ry="10" fill="oklch(0.9 0.025 240)" />
        {/* Bottom tier */}
        <rect x="40" y="150" width="160" height="55" rx="6" fill="url(#tier1)" />
        <path d="M40 155 Q60 168 80 155 T120 155 T160 155 T200 155 L200 150 L40 150 Z" fill="oklch(0.95 0.06 90)" />
        {/* Middle tier */}
        <rect x="65" y="105" width="110" height="50" rx="6" fill="url(#tier2)" />
        <path d="M65 110 Q85 122 105 110 T145 110 T175 110 L175 105 L65 105 Z" fill="oklch(0.97 0.04 230)" />
        {/* Top tier */}
        <rect x="90" y="65" width="60" height="45" rx="6" fill="url(#tier3)" />
        <path d="M90 70 Q105 80 120 70 T150 70 L150 65 L90 65 Z" fill="oklch(0.95 0.06 90)" />
        {/* Candle */}
        <rect x="116" y="38" width="8" height="28" rx="2" fill="oklch(0.62 0.13 245)" />
        {/* Flame */}
        <motion.ellipse
          cx="120" cy="32" rx="6" ry="11"
          fill="url(#flame)"
          animate={{ ry: [11, 13, 11], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 0.6, repeat: Infinity }}
        />
        <motion.circle cx="120" cy="22" r="14" fill="oklch(0.95 0.15 80)" opacity="0.35"
          animate={{ r: [14, 18, 14], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
        {/* Sprinkles */}
        {[
          [55, 175, "oklch(0.7 0.18 25)"], [85, 185, "oklch(0.78 0.16 90)"], [120, 178, "oklch(0.62 0.13 245)"],
          [155, 188, "oklch(0.7 0.18 340)"], [185, 178, "oklch(0.78 0.16 90)"],
          [80, 128, "oklch(0.62 0.13 245)"], [110, 135, "oklch(0.78 0.16 90)"], [140, 128, "oklch(0.7 0.18 25)"],
          [100, 88, "oklch(0.7 0.18 340)"], [130, 92, "oklch(0.62 0.13 245)"],
        ].map(([x, y, c], i) => (
          <circle key={i} cx={x as number} cy={y as number} r="2.5" fill={c as string} />
        ))}
        <defs>
          <linearGradient id="tier1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.78 0.12 245)" />
            <stop offset="100%" stopColor="oklch(0.62 0.13 245)" />
          </linearGradient>
          <linearGradient id="tier2" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.96 0.02 240)" />
            <stop offset="100%" stopColor="oklch(0.86 0.06 240)" />
          </linearGradient>
          <linearGradient id="tier3" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.88 0.14 85)" />
            <stop offset="100%" stopColor="oklch(0.72 0.16 70)" />
          </linearGradient>
          <radialGradient id="flame">
            <stop offset="0%" stopColor="oklch(0.98 0.12 95)" />
            <stop offset="60%" stopColor="oklch(0.82 0.18 60)" />
            <stop offset="100%" stopColor="oklch(0.65 0.22 30)" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

export function Balloons() {
  const balloons = [
    { color: "oklch(0.78 0.12 245)", left: "6%", top: "12%", delay: 0 },
    { color: "oklch(0.85 0.14 85)", left: "12%", top: "30%", delay: 0.5 },
    { color: "oklch(0.85 0.08 340)", left: "82%", top: "10%", delay: 1 },
    { color: "oklch(0.78 0.12 245)", left: "88%", top: "32%", delay: 1.5 },
    { color: "oklch(0.85 0.14 85)", left: "4%", top: "55%", delay: 0.7 },
    { color: "oklch(0.85 0.08 340)", left: "92%", top: "58%", delay: 0.3 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block">
      {balloons.map((b, i) => (
        <div
          key={i}
          className="absolute animate-balloon-float"
          style={{ left: b.left, top: b.top, animationDelay: `${b.delay}s` }}
        >
          <svg width="60" height="86" viewBox="0 0 60 86">
            <ellipse cx="30" cy="30" rx="26" ry="30" fill={b.color} opacity="0.92" />
            <ellipse cx="22" cy="22" rx="6" ry="9" fill="white" opacity="0.45" />
            <path d="M27 60 L33 60 L30 66 Z" fill={b.color} />
            <path d="M30 66 Q24 74 32 80 Q40 84 28 86" stroke="oklch(0.7 0.05 245)" strokeWidth="1" fill="none" />
          </svg>
        </div>
      ))}
    </div>
  );
}
