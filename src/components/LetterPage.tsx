import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FloatingParticles, GlowOrbs } from "@/components/Particles";

const paragraphs = [
  "Happy Birthday to one of the most important person of my life.",
  "Thank you for being my friend, my supporter, and the person who has stood beside me through so many moments😊. Your kindness, patience, humor, and presence have made countless ordinary days special.",
  "On your birthday, I wish you endless happiness, good health, success in everything you pursue(MOST IMPORTANT), and all the love and peace your heart deserves.",
  "May every dream you hold close come true and may life reward you with beautiful opportunities and unforgettable experiences.",
  "No matter where life takes us, the memories we've shared will always remain special to me.",
  "AAJ KE LIYE BAS ITNA HI 😜",
];

export function LetterPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-hero py-20 px-6">
      <GlowOrbs />
      <FloatingParticles count={25} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 mx-auto max-w-3xl"
      >
        <div className="text-center mb-12">
          <p className="font-script text-5xl md:text-6xl text-gradient-sky">A letter for you</p>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-gold" />
        </div>

        <div className="glass rounded-3xl p-8 md:p-14 shadow-soft">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-display text-3xl md:text-4xl text-foreground"
          >
            Dear RV,
          </motion.h2>

          <div className="mt-8 space-y-6 text-base md:text-lg leading-relaxed text-foreground/85">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.2, duration: 0.7 }}
              >
                {p}
              </motion.p>
            ))}

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 0.8 }}
              className="font-display text-2xl md:text-3xl text-gradient-gold pt-4"
            >
              Happy Birthday once again, DD. 🎂✨
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.1 }}
              className="font-script text-3xl md:text-4xl text-sky-deep pt-2"
            >
              — Always your gandi💕
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.8 }}
          className="mt-12 flex justify-center"
        >
          <Link to="/memories">
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-3 rounded-full glass border border-white/70 px-9 py-4 text-base font-medium text-sky-deep shadow-card"
            >
              See Our Memories
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
