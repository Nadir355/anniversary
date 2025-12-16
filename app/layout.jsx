"use client";

import { useState } from "react";
import "./globals.css";
import BackgroundAnimation from "./components/BackgroundAnimation";

export default function RootLayout({ children }) {
  const [animationOn, setAnimationOn] = useState(true);
  const [night, setNight] = useState(false);
  const [speed, setSpeed] = useState(2); // 1=slow 2=normal 3=fast 4=ultra

  const cycleSpeed = () => {
    setSpeed((prev) => (prev >= 4 ? 1 : prev + 1));
  };

  const speedEmoji = ["", "🐢", "🚶", "🏃", "⚡"][speed];

  return (
    <html lang="en">
      <body
        className={`min-h-screen transition-colors duration-500 ${
          night
            ? "night"
            : "bg-gradient-to-br from-pink-100 via-rose-100 to-red-100"
        }`}
      >
        {/* Background Animation */}
        <BackgroundAnimation enabled={animationOn} speed={speed} />

        {/* Controls */}
      

        {children}
      </body>
    </html>
  );
}
