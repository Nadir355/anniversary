"use client";

import Link from "next/link";
import NavBar from "../../components/NavBar";

export default function SilentMoments() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-start px-6 pt-24 text-center bg-gradient-to-b from-pink-50 to-pink-200">
      <NavBar />

      <h1 className="text-3xl sm:text-4xl font-bold text-pink-600 mb-8 drop-shadow-md">
        🌙 Silent Moments That Meant Everything 🌙
      </h1>

      <div className="max-w-xl bg-white/90 backdrop-blur p-6 rounded-2xl shadow-lg text-left text-lg space-y-4">
        <p>It wasn’t always about talking. Those silent moments, just holding hands or sitting close, spoke volumes.</p>
        <p>They taught me that love isn’t always loud—it’s in every quiet heartbeat we share.</p>
      </div>

      <Link
        href="/memories"
        className="mt-8 text-pink-500 font-semibold hover:underline"
      >
        ← Back to Memories
      </Link>
    </main>
  );
}
