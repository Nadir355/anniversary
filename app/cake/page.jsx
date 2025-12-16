"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import NavBar from "../components/NavBar";
import Confetti from "react-confetti";

export default function Cake() {
  const [cut, setCut] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateSize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Firework burst settings
  const confettiBursts = cut
    ? [
        { startVelocity: 30, spread: 120, gravity: 0.3, decay: 0.95 },
        { startVelocity: 20, spread: 90, gravity: 0.4, decay: 0.95 },
        { startVelocity: 15, spread: 60, gravity: 0.5, decay: 0.9 },
      ]
    : [];

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden bg-gradient-to-b from-pink-50 to-pink-200">
      <NavBar />

      <h1 className="text-3xl sm:text-4xl font-bold text-pink-600 mb-8 drop-shadow-md animate-pulse">
        🎂 Cut the Cake 🎂
      </h1>

      {/* Cake */}
      <div
        className={`text-8xl sm:text-9xl cursor-pointer transition-transform duration-500 ${
          cut ? "rotate-[15deg] scale-110" : "hover:scale-110"
        }`}
        onClick={() => setCut(true)}
      >
        {cut ? "🍰" : "🎂"}
      </div>

      {/* Confetti Firework */}
      {cut &&
        windowSize.width > 0 &&
        confettiBursts.map((burst, i) => (
          <Confetti
            key={i}
            width={windowSize.width}
            height={windowSize.height}
            numberOfPieces={100}
            recycle={false}
            gravity={burst.gravity}
            initialVelocityX={{ min: -burst.startVelocity, max: burst.startVelocity }}
            initialVelocityY={{ min: -burst.startVelocity, max: burst.startVelocity }}
            decay={burst.decay}
            wind={0}
            colors={["#ff4d6d", "#ffb3c1", "#ffe066", "#6bc1ff", "#c1ffda"]}
          />
        ))}

      <p className="mt-6 text-lg font-semibold">
        {cut
          ? "💖 Cake cut! Happy Anniversary, my love 💖"
          : "Click the cake to cut it 🎉"}
      </p>

      <Link
        href="/"
        className="mt-8 text-pink-500 font-semibold hover:underline"
      >
        ← Back to Home
      </Link>
    </main>
  );
}
