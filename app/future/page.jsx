"use client";

import NavBar from "../components/NavBar";
import Link from "next/link";

export default function Future() {
  const plans = [
    { text: "🌍 Traveling to new places together", emoji: "✈️", href: "/future/travel" },
    { text: "🏡 Building a peaceful life side by side", emoji: "🛖", href: "/future/home" },
    { text: "🎯 Supporting each other’s dreams", emoji: "🌟", href: "/future/dreams" },
    { text: "❤️ Growing old with endless love", emoji: "💞", href: "/future/love" },
  ];

  return (
    <>
      <NavBar />

      <main className="pt-24 min-h-screen flex flex-col items-center justify-start px-6 text-center bg-gradient-to-b from-pink-50 to-pink-200">
        <h1 className="text-3xl sm:text-4xl font-bold text-pink-600 mb-12 drop-shadow-lg">
          ✨ Our Future Plans ✨
        </h1>

        <div className="max-w-xl w-full flex flex-col gap-8"> {/* Proper gap between cards */}
          {plans.map((plan, index) => (
            <Link key={index} href={plan.href}>
              <div
                className="relative p-6 rounded-3xl shadow-xl border border-pink-200 bg-gradient-to-r from-pink-50 via-pink-100 to-pink-50 transform transition duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer opacity-0 animate-fadeUp"
                style={{ animationDelay: `${index * 0.3}s`, animationFillMode: "forwards" }}
              >
                <span className="absolute text-3xl top-4 right-5">{plan.emoji}</span>
                <p className="text-lg sm:text-xl font-semibold">{plan.text}</p>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href="/"
          className="mt-12 px-6 py-3 bg-pink-500 text-white font-semibold rounded-full shadow-lg hover:bg-pink-600 transition"
        >
          ← Back to Home
        </Link>
      </main>

      <style jsx>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeUp {
          animation: fadeUp 0.8s ease forwards;
        }
      `}</style>
    </>
  );
}
