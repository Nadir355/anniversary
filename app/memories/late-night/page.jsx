"use client";

import Link from "next/link";
import NavBar from "../../components/NavBar";

export default function LateNight() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-start px-6 pt-24 text-center bg-gradient-to-b from-pink-50 to-pink-200">
      <NavBar />

      <h1 className="text-3xl sm:text-4xl font-bold text-pink-600 mb-8 drop-shadow-md">
        📸 Late Night Talks and Laughs 📸
      </h1>

      <div className="max-w-xl bg-white/90 backdrop-blur p-6 rounded-2xl shadow-lg text-left text-lg space-y-4">
        <p>Those quiet nights filled with laughter and secrets made me feel so close to you.</p>
        <p>Every chat, every smile, every silly joke… I cherish them all and replay them in my heart.</p>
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
