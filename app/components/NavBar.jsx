"use client";

import Link from "next/link";

export default function NavBar() {
  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white/30 backdrop-blur-md shadow-md rounded-b-2xl border-b border-pink-200">
      <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* App Name / Logo */}
        <div className="text-2xl font-bold text-pink-600 drop-shadow-md">
          Salva ❤️ Nadir
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap gap-6 relative">
          {/* Optional floating hearts behind links */}
          <span className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <span className="absolute animate-heart text-pink-300 text-xl" style={{ left: '10%', top: '30%' }}>💖</span>
            <span className="absolute animate-heart text-pink-300 text-xl" style={{ left: '70%', top: '50%' }}>💖</span>
          </span>

          <Link
            href="/love-letter"
            className="text-pink-600 font-semibold hover:text-pink-500 hover:scale-105 transition-transform duration-300"
          >
            Love Letter
          </Link>
          <Link
            href="/memories"
            className="text-pink-600 font-semibold hover:text-pink-500 hover:scale-105 transition-transform duration-300"
          >
            Memories
          </Link>
          <Link
            href="/future"
            className="text-pink-600 font-semibold hover:text-pink-500 hover:scale-105 transition-transform duration-300"
          >
            Future Plans
          </Link>
          <Link
            href="/cake"
            className="text-pink-600 font-semibold hover:text-pink-500 hover:scale-105 transition-transform duration-300"
          >
            Cut the Cake
          </Link>
        </div>
      </nav>

      {/* Heart floating animation */}
      <style jsx>{`
        @keyframes heartFloat {
          0% { transform: translateY(0) scale(1); opacity: 0.7; }
          50% { transform: translateY(-8px) scale(1.1); opacity: 1; }
          100% { transform: translateY(0) scale(1); opacity: 0.7; }
        }
        .animate-heart {
          animation: heartFloat 3s ease-in-out infinite;
        }
      `}</style>
    </header>
  );
}
