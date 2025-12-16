"use client";

import Link from "next/link";
import AnniversaryCountdown from "./components/AnniversaryCountdown";
import Navbar from "./components/NavBar";


export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 relative z-20">
      <Navbar />
      <h1 className="text-4xl font-bold mb-10 text-pink-600 drop-shadow">
        💖 Happy Anniversary 💖
      </h1>
      <AnniversaryCountdown />

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-md">
        <Link
          href="/love-letter"
          className="bg-white/90 backdrop-blur rounded-xl shadow-md p-6 text-center hover:scale-105 transition"
        >
          <div className="text-4xl">❤️</div>
          <p className="mt-2 font-semibold">Love Letter</p>
        </Link>

        <Link
          href="/memories"
          className="bg-white/90 backdrop-blur rounded-xl shadow-md p-6 text-center hover:scale-105 transition"
        >
          <div className="text-4xl">🗝️</div>
          <p className="mt-2 font-semibold">Treasure Memories</p>
        </Link>

        <Link
          href="/future"
          className="bg-white/90 backdrop-blur rounded-xl shadow-md p-6 text-center hover:scale-105 transition"
        >
          <div className="text-4xl">✨</div>
          <p className="mt-2 font-semibold">Future Plans</p>
        </Link>

        <Link
          href="/cake"
          className="bg-white/90 backdrop-blur rounded-xl shadow-md p-6 text-center hover:scale-105 transition"
        >
          <div className="text-4xl">🎂</div>
          <p className="mt-2 font-semibold">Cut the Cake</p>
        </Link>
        {/* Place it somewhere subtle, e.g., bottom-right corner */}
        <div
          className="absolute bottom-4 right-4 text-2xl cursor-pointer select-none opacity-60 hover:opacity-100 transition"
          onClick={() => window.location.href = "/surprise/treasure"}
          title="Find the surprise"
        >
          💌
        </div>
      </div>
    </main>
  );
}
