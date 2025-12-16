"use client";

import NavBar from "../components/NavBar";
import Link from "next/link";

export default function LoveLetter() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
      {/* NavBar */}
      <NavBar />

      {/* Page Title */}
      <h1 className="text-4xl sm:text-5xl font-extrabold text-pink-600 drop-shadow-lg mb-8 animate-pulse">
        ❤️ My Love Letter ❤️
      </h1>

      {/* Love Letter Card */}
      <div className="max-w-xl bg-gradient-to-br from-pink-100/90 via-white/80 to-pink-50/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 relative z-10 animate-fadeUp border border-pink-200">
        <p className="text-lg sm:text-xl leading-relaxed text-gray-900">
          From the first moment to today, every second with you has been special. 
          Your smile is my favorite place, and your presence makes my world complete. 
          This anniversary is not just a date — it is a reminder of how lucky I am to have you.
        </p>
        <p className="mt-6 text-right text-pink-600 font-semibold text-lg sm:text-xl">
          — Yours Forever
        </p>
      </div>

      {/* Back Link */}
      <Link
        href="/"
        className="mt-10 text-pink-500 font-semibold hover:underline z-10"
      >
        ← Back to Home
      </Link>

      {/* Tailwind Animations */}
      <style jsx>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeUp {
          animation: fadeUp 1s ease forwards;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-pulse {
          animation: pulse 2s infinite;
        }
      `}</style>
    </main>
  );
}
