"use client";

import Link from "next/link";
import NavBar from "../../components/NavBar";

export default function Dreams() {
  const dreams = [
    {
      title: "📚 Learning & Growth",
      text: "We will always encourage each other to learn, improve, and become better versions of ourselves."
    },
    {
      title: "💼 Career & Purpose",
      text: "No matter how hard the journey gets, we will stand beside each other and support every goal with patience and belief."
    },
    {
      title: "🤲 Faith & Strength",
      text: "Through prayers and trust in Allah, we will find strength together in every phase of life."
    },
    {
      title: "🌱 Emotional Support",
      text: "On difficult days, we will be each other’s peace, comfort, and motivation to keep going."
    }
  ];

  return (
    <>
      <NavBar />

      <main className="pt-24 min-h-screen flex flex-col items-center px-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-12 drop-shadow">
          🎯 Supporting Each Other’s Dreams 🎯
        </h1>

        <div className="max-w-2xl w-full space-y-8">
          {dreams.map((item, index) => (
            <div
              key={index}
              className="
                p-6
                rounded-3xl
                bg-white/80
                backdrop-blur
                shadow-lg
                transition
                duration-300
                hover:scale-[1.02]
              "
            >
              <h2 className="text-xl font-semibold text-pink-600 mb-2">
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
