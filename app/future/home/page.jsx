"use client";

import Link from "next/link";
import NavBar from "../../components/NavBar";

export default function HomeLife() {
  const lifeMoments = [
    {
      title: "🏡 A Warm Home",
      text: "A simple home filled with respect, laughter, and quiet evenings where peace lives in every corner."
    },
    {
      title: "☕ Everyday Moments",
      text: "Sharing tea, small talks, and silent understanding — finding happiness in ordinary days."
    },
    {
      title: "🤍 Emotional Safety",
      text: "A place where we can be ourselves without fear, knowing we are always understood and protected."
    },
    {
      title: "🤲 Faith & Balance",
      text: "Living with gratitude, patience, and trust in Allah — building a life that feels calm and meaningful."
    }
  ];

  return (
    <>
      <NavBar />

      <main className="pt-24 min-h-screen flex flex-col items-center px-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-12 drop-shadow">
          🏡 Building a Peaceful Life 🏡
        </h1>

        <div className="max-w-2xl w-full space-y-8">
          {lifeMoments.map((item, index) => (
            <div
              key={index}
              className="
                p-7
                rounded-3xl
                bg-white/85
                backdrop-blur
                shadow-md
                transition
                duration-300
                hover:shadow-xl
                hover:scale-[1.02]
              "
            >
              <h2 className="text-xl font-semibold text-pink-600 mb-3">
                {item.title}
              </h2>

              <p className="text-gray-700 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
        <Link
          href="/future"
          className="mt-12 text-pink-600 font-semibold hover:underline"
        >
          ← Back to Future Plans
        </Link>

      </main>
    </>
  );
}
