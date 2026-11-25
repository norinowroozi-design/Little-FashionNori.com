"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = async () => {
    if (!videoRef.current) return;

    try {
      await videoRef.current.play();
      setPlaying(true);
    } catch (error) {
      console.error("Video playback failed:", error);
    }
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="group relative overflow-hidden rounded-[35px] bg-[#e9eef2] p-5 shadow-xl md:p-14"
      >
        {/* Video container */}
        <div className="relative aspect-video overflow-hidden rounded-[25px] bg-black shadow-2xl">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src="/video/mit.mp4"
            poster="/images/video-thumbnail.jpg"
            controls={playing}
            playsInline
            preload="metadata"
            onEnded={() => setPlaying(false)}
          />

          {/* Play overlay */}
          {!playing && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/5">
              <motion.button
                onClick={handlePlay}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300 }}
                aria-label="Play video"
                className="group/play flex h-20 w-20 items-center justify-center rounded-full bg-white/70 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:bg-white md:h-28 md:w-28"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-1 h-9 w-9 text-gray-800 transition-transform duration-300 group-hover/play:scale-110"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.button>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
