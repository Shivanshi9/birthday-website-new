import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

export function FloatingParticles({ count = 30 }: { count?: number }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const particles = useMemo(() => {
    if (!mounted) return [];
    return Array.from({ length: count }).map((_, i) => ({
      size: 4 + Math.random() * 10,
      left: Math.random() * 100,
      duration: 12 + Math.random() * 18,
      delay: Math.random() * -20,
      isGold: i % 3 === 0,
    }));
  }, [count, mounted]);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {particles.map((p, i) => (
        <span
          key={i}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animation: `float-up ${p.duration}s linear ${p.delay}s infinite`,
            background: p.isGold
              ? "radial-gradient(circle, oklch(0.88 0.14 85) 0%, transparent 70%)"
              : "radial-gradient(circle, oklch(0.85 0.08 230) 0%, transparent 70%)",
            filter: "blur(0.5px)",
          }}
          className="absolute bottom-0 rounded-full opacity-70"
        />
      ))}
    </div>
  );
}


export function GlowOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden -z-0">
      <motion.div
        className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-sky/40 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-gold-soft/50 blur-3xl"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blush/40 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
