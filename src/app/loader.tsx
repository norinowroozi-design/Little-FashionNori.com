"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function IntroLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.main
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] text-white"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#172554_0%,_#050505_65%)]" />

          {/* Background lights */}
          <motion.div
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.15, 0.3, 0.15],
            }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute h-96 w-96 rounded-full bg-blue-600 blur-[150px]"
          />

          {/* Main loader */}
          <div className="relative flex flex-col items-center">
            {/* Rotating rings */}
            <div className="relative flex h-40 w-40 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue-400 border-r-cyan-400"
              />

              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border border-dashed border-purple-400/60"
              />

              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  boxShadow: [
                    "0 0 20px #2563eb",
                    "0 0 55px #06b6d4",
                    "0 0 20px #2563eb",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-500 via-cyan-400 to-purple-600"
              />

              {/* Orbiting dot */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
              >
                <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_20px_5px_#38bdf8]" />
              </motion.div>
            </div>

            {/* Loading title */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mt-12 text-xl font-bold tracking-[0.5em]"
            >
              LOADING
            </motion.h1>

            {/* Animated dots */}
            <div className="mt-5 flex gap-2">
              {[0, 1, 2].map((item) => (
                <motion.span
                  key={item}
                  animate={{
                    opacity: [0.2, 1, 0.2],
                    scale: [0.8, 1.3, 0.8],
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: item * 0.2,
                  }}
                  className="h-2 w-2 rounded-full bg-cyan-400"
                />
              ))}
            </div>

            <p className="mt-5 text-xs tracking-[0.2em] text-white/40">
              Preparing your experience
            </p>
          </div>

          {/* Bottom decoration */}
          <div className="absolute bottom-8 text-[10px] tracking-[0.4em] text-white/20">
            POWERED BY INNOVATION
          </div>
        </motion.main>
      )}
    </AnimatePresence>
  );
}
