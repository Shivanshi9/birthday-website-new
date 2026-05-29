import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, VolumeX } from "lucide-react";

// A gentle public-domain piano lullaby. If it fails to load, the toggle simply does nothing.
const TRACK = "https://cdn.pixabay.com/audio/2022/10/18/audio_31e3f6d8d3.mp3";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = async () => {
    if (!audioRef.current) {
      const a = new Audio(TRACK);
      a.loop = true;
      a.volume = 0.35;
      audioRef.current = a;
    }
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch {
        /* autoplay blocked or load failed — ignore */
      }
    }
  };

  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      aria-label={playing ? "Mute music" : "Play music"}
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full glass shadow-card text-sky-deep"
    >
      {playing ? (
        <Music className="h-5 w-5 animate-pulse" />
      ) : (
        <VolumeX className="h-5 w-5" />
      )}
    </motion.button>
  );
}
