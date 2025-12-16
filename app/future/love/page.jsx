"use client";

import Link from "next/link";
import NavBar from "../../components/NavBar";

export default function EndlessLove() {
  const moments = [
    {
      title: "🤍 A Love That Grows",
      text: "Not loud, not rushed — a love that deepens with time, patience, and understanding."
    },
    {
      title: "🌙 Through Every Season",
      text: "Standing together in joy and hardship, knowing that every phase of life is easier when shared."
    },
    {
      title: "🕊️ Peace Over Perfection",
      text: "Choosing calm conversations over arguments, respect over ego, and silence over anger."
    },
    {
      title: "👵👴 Growing Old Side by Side",
      text: "One day, with wrinkled hands and gentle smiles, looking back at a life we built together."
    },
    {
      title: "🤲 A Love Blessed by Allah",
      text: "A relationship rooted in faith, gratitude, and trust — where love is also an act of worship."
    }
  ];

  return (
    <>
      <NavBar />

      <main className="pt-24 min-h-screen flex flex-col items-center px-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-12 drop-shadow">
          ❤️ Growing Old With Endless Love ❤️
        </h1>

        <div className="max-w-2xl w-full space-y-8">
          {moments.map((item, index) => (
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
