import { motion, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { Heart, Camera } from "lucide-react";
import { FloatingParticles, GlowOrbs } from "@/components/Particles";
import photo1 from "@/assests/1.jpeg";
import photo2 from "@/assests/2.jpeg";
import photo3 from "@/assests/3.jpeg";
import photo4 from "@/assests/4.jpeg";
import photo5 from "@/assests/5.jpeg";
import photo6 from "@/assests/6.jpeg";


const memories = [
  { image: photo1, date: "The Beginning", title: "Our First photo Together", desc: "Two strangers who had no idea they'd become each other's people. The start of something quietly extraordinary.", color: "oklch(0.78 0.12 245)" },
  { image: photo2, date: "That One Evening", title: "Our Funniest Moment", desc: "Laughter so loud our stomachs hurt and our eyes teared. The kind of joke only we still understand.", color: "oklch(0.85 0.14 85)" },
  { image: photo3, date: "Somewhere Together", title: "The Best Trip Together", desc: "New roads, shared playlists, terrible food choices, and memories that will outlive the photos.", color: "oklch(0.85 0.08 340)" },
  { image: photo4, date: "Past Midnight", title: "Late Night Conversations", desc: "Talks about dreams, fears, life and everything in between. The hours that built our friendship.", color: "oklch(0.7 0.13 280)" },
  { image: photo5, date: "Every Year", title: "Celebrations We Shared", desc: "Birthdays, wins, small victories, festive nights — every moment made better because you were there.", color: "oklch(0.78 0.16 70)" },
  { image: photo6, date: "Through It All", title: "Moments That Made Us Stronger", desc: "The quiet support, the honest words, the showing up. The reason this friendship became unbreakable.", color: "oklch(0.7 0.18 25)" },
];

function MemoryCard({ m, i }: { m: typeof memories[number]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isLeft = i % 2 === 0;

  return (
    <div ref={ref} className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-4 md:gap-8">
      {/* Left side */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1 }}
        className={`${isLeft ? "block" : "hidden md:block"} ${isLeft ? "" : "md:invisible"}`}
      >
        {isLeft && <Card m={m} />}
      </motion.div>

      {/* Center dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ delay: 0.3, type: "spring" }}
        className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-gold shadow-glow"
      >
        <Heart className="h-5 w-5 text-foreground fill-current" />
      </motion.div>

      {/* Right side */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1 }}
        className={`${!isLeft ? "block" : "hidden md:block"} ${!isLeft ? "" : "md:invisible"}`}
      >
        {!isLeft && <Card m={m} />}
      </motion.div>
    </div>
  );
}

function Card({ m }: { m: typeof memories[number] }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="glass group rounded-2xl p-6 shadow-card hover:shadow-glow transition-shadow"
    >
      <div
        className="relative h-80 w-full overflow-hidden rounded-xl mb-4"
        style={{
          background: `linear-gradient(135deg, ${m.color}, oklch(0.95 0.04 240))`,
        }}
      >
        
            <img
      src={m.image}
      alt={m.title}
      className="h-full w-full object-cover object-center"
    />

      <div className="absolute bottom-2 right-2 flex items-center gap-1 text-[10px] uppercase tracking-wider text-white/80 glass rounded-full px-2 py-1">
        <Camera className="h-3 w-3" /> Memory
      </div>
      </div> 
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{m.date}</p>
      <h3 className="mt-2 font-display text-2xl text-foreground">{m.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-foreground/75">{m.desc}</p>
    </motion.div>
  );
}

export function MemoriesPage() {
  const closingRef = useRef<HTMLDivElement>(null);
  const closingInView = useInView(closingRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!closingInView) return;
    const fire = (origin: { x: number; y: number }) =>
      confetti({
        particleCount: 80,
        spread: 70,
        origin,
        colors: ["#f5c76b", "#7fb1e8", "#f4a8a8", "#ffffff", "#c9a0dc"],
      });
    fire({ x: 0.2, y: 0.4 });
    setTimeout(() => fire({ x: 0.8, y: 0.4 }), 250);
    setTimeout(() => fire({ x: 0.5, y: 0.3 }), 500);
    const id = setInterval(() => {
      confetti({
        particleCount: 30,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ["#f5c76b", "#7fb1e8", "#f4a8a8"],
      });
      confetti({
        particleCount: 30,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ["#f5c76b", "#7fb1e8", "#f4a8a8"],
      });
    }, 1800);
    return () => clearInterval(id);
  }, [closingInView]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-hero py-20 px-6">
      <GlowOrbs />
      <FloatingParticles count={20} />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-script text-4xl md:text-5xl text-gradient-sky">Chapter Three</p>
          <h2 className="mt-3 font-display text-5xl md:text-6xl text-foreground">
            Our Friendship Journey <span className="text-destructive">❤️</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            A small timeline of the moments that made us, us.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline spine */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold to-transparent" />

          <div className="space-y-16">
            {memories.map((m, i) => (
              <MemoryCard key={i} m={m} i={i} />
            ))}
          </div>
        </div>

        {/* Closing */}
        <div ref={closingRef} className="relative mt-32 text-center">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={closingInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ type: "spring", stiffness: 120, delay: 0.2 }}
            className="mx-auto mb-8"
          >
            <Heart
              className="h-24 w-24 mx-auto fill-destructive text-destructive animate-pulse-glow animate-heart-beat"
            />
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            animate={closingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="font-display text-2xl md:text-3xl italic leading-relaxed text-foreground max-w-3xl mx-auto"
          >
            "Some friendships are temporary, but some become a part of who we are.
            Thank you for being one of the best parts of my journey.
            <span className="block mt-3 text-gradient-gold not-italic">Happy Birthday, RV. ❤️</span>"
          </motion.blockquote>
        </div>

        {/* Footer */}
        <footer className="mt-24 text-center pb-6">
          <div className="mx-auto h-px w-24 bg-gradient-gold mb-6" />
          <p className="text-sm text-muted-foreground">
            Made with <span className="text-destructive">❤️</span> for{" "}
            <span className="font-display text-foreground">RV</span> on his Birthday
            <span className="text-gradient-gold font-medium"> · 30 May</span>
          </p>
        </footer>
      </div>
    </div>
  );
}
