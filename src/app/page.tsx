/* eslint-disable @next/next/no-img-element */
"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const MirrorCubeExperience = dynamic(
  () => import("@/components/MirrorCubeExperience"),
  { ssr: false },
);

export default function Home() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 10);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_#1f2937,_transparent_60%)] opacity-60" />
      <header className="absolute left-1/2 top-10 z-20 w-full max-w-4xl -translate-x-1/2 px-6 text-center md:text-left">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-slate-200 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Mirror Lab
        </div>
        <h1 className="mt-6 text-3xl font-semibold leading-tight text-white md:text-5xl">
          Explore a reflective cube in an immersive 3D playground.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-slate-300 md:text-lg">
          Drag to orbit, scroll to zoom, and watch the world fold across the
          cube&apos;s polished facets. Dynamic reflections, floating lights, and
          particles respond in real time.
        </p>
      </header>
      <main className="relative flex min-h-screen items-center justify-center px-4 pb-16 pt-32">
        {ready && <MirrorCubeExperience />}
      </main>
      <footer className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-6 rounded-full bg-white/10 px-6 py-3 text-sm text-slate-100 backdrop-blur md:text-base">
        <div className="flex items-center gap-2">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=100&q=80"
            alt="avatar"
            className="h-8 w-8 rounded-full border border-white/30 object-cover"
          />
          <span className="hidden text-xs uppercase tracking-wider text-slate-300 sm:block">
            Artist Mode
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-300">
          <span>Drag</span>
          <span className="h-1 w-8 rounded-full bg-white/30" />
          <span>Zoom</span>
        </div>
      </footer>
    </div>
  );
}
