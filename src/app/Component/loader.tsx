"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 3200;

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const value = Math.min(100, (elapsed / duration) * 100);

      setProgress(Math.floor(value));

      if (value >= 100) {
        clearInterval(interval);
        setExit(true);

        setTimeout(() => setVisible(false), 900);
      }
    }, 25);

    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-999999 flex items-center justify-center overflow-hidden bg-[#052F24] text-white transition-all duration-1000 ${
        exit ? "scale-105 opacity-0" : "scale-100 opacity-100"
      }`}
    >
      {/* Background lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,117,74,0.28),_transparent_65%)]" />

      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* Decorative circles */}
      <div className="absolute -left-60 -top-60 h-162.5 w-162.5 rounded-full border border-white/[0.07]" />
      <div className="absolute -right-60 -bottom-60 h-187.5 w-187.5 rounded-full border border-white/[0.07]" />

      {/* Main content */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center px-8">
        {/* Emblem */}
        <div className="relative flex h-48 w-48 items-center justify-center">
          <div className="absolute inset-0 animate-[spin_18s_linear_infinite] rounded-full border border-[#C5A66A]/50" />

          <div className="absolute inset-3 rounded-full border border-white/10" />

          <div className="absolute inset-6 rounded-full border border-[#C5A66A]/30" />

          <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#C5A66A] bg-[#0A4937] shadow-[0_0_70px_rgba(0,117,74,0.3)]">
            <span className="text-6xl font-serif text-[#D9BD86]">S</span>
          </div>

          {/* Orbiting dot */}
          <div className="absolute inset-0 animate-[spin_5s_linear_infinite]">
            <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#D9BD86] shadow-[0_0_15px_#D9BD86]" />
          </div>
        </div>

        {/* Brand */}
        <h1 className="mt-12 text-4xl font-semibold tracking-[0.45em] sm:text-5xl">
          STARBUCKS
        </h1>

        <div className="mt-5 flex items-center gap-4">
          <div className="h-px w-10 bg-[#C5A66A]/60" />

          <span className="text-[10px] tracking-[0.5em] text-[#D9BD86]">
            COFFEE EXPERIENCE
          </span>

          <div className="h-px w-10 bg-[#C5A66A]/60" />
        </div>

        {/* Loading information */}
        <div className="mt-24 w-full max-w-md">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-[10px] tracking-[0.35em] text-white/40">
                PREPARING YOUR EXPERIENCE
              </p>

              <p className="mt-2 text-sm tracking-wider text-white/80">
                {progress < 100
                  ? "Something wonderful is brewing..."
                  : "Welcome to Starbucks."}
              </p>
            </div>

            <span className="font-serif text-3xl text-[#D9BD86]">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>

          {/* Progress */}
          <div className="h-0.5 w-full overflow-hidden bg-white/10">
            <div
              className="h-full bg-[#D9BD86] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom details */}
      <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between text-[9px] tracking-[0.3em] text-white/30">
        <span>EST. 1971</span>

        <span>CRAFTED BY NORAQA NOWROOZI</span>
      </div>
    </div>
  );
}
