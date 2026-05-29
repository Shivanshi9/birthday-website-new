import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { FloatingParticles, GlowOrbs } from "@/components/Particles";
import { BirthdayCake, Balloons } from "@/components/Cake";

export function WelcomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-hero">
      <GlowOrbs />
      <FloatingParticles count={40} />
      <Balloons />

      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full glass px-5 py-2 text-sm tracking-[0.25em] uppercase text-sky-deep"
        >
          <Sparkles className="h-4 w-4" /> A little something for you
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight"
        >
          <span className="block text-foreground">🎉 Happy Birthday</span>
          <motion.span
            className="block mt-2 text-gradient-gold italic"
            style={{
              backgroundSize: "200% auto",
              animation: "shimmer-text 4s linear infinite",
              backgroundImage: "linear-gradient(90deg, oklch(0.78 0.16 70), oklch(0.92 0.14 95), oklch(0.78 0.16 70))",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            DD
          </motion.span>
          <span className="block text-foreground">🎉</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-8 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed"
        >
          Today is not just your birthday, it's a celebration of the wonderful person you are
          and the countless memories we've created together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10"
        >
          <BirthdayCake />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-10"
        >
          <Link to="/letter">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-gold px-10 py-5 text-lg font-medium text-foreground shadow-glow transition-all"
            >
              <span>Click Here</span>
              <Heart className="h-5 w-5 fill-destructive text-destructive animate-heart-beat" />
              <span className="absolute inset-0 rounded-full bg-white/0 transition-colors group-hover:bg-white/15" />
            </motion.button>
          </Link>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            ✨ Open your gift ✨
          </p>
        </motion.div>
      </main>
    </div>
  );
}
