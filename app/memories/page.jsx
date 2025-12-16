"use client";

import Link from "next/link";
import NavBar from "../components/NavBar";

export default function Memories() {
  const memories = [
    { text: "🌸 Our first conversation", href: "/memories/first-convo" },
    { text: "📸 Late night talks and laughs", href: "/memories/late-night" },
    { text: "🌙 Silent moments that meant everything", href: "/memories/silent-moments" },
    { text: "💫 Every memory that made us stronger", href: "/memories/stronger" },
  ];

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-start px-6 pt-24 text-center overflow-hidden bg-gradient-to-b from-pink-50 to-pink-200">
      <NavBar />

      <h1 className="text-3xl sm:text-4xl font-bold text-pink-600 mb-12 drop-shadow-md">
        🗝️ Treasure Memories 🗝️
      </h1>

      <div className="max-w-xl w-full">
        {memories.map((memory, index) => (
          <Link key={index} href={memory.href}>
            <div
              className="relative p-6 mb-6 rounded-2xl shadow-lg bg-gradient-to-r from-pink-100 via-pink-50 to-pink-100 transform transition duration-500 hover:scale-105 cursor-pointer opacity-0 animate-fadeUp"
              style={{ animationDelay: `${index * 0.3}s`, animationFillMode: "forwards" }}
            >
              <p className="text-lg font-semibold">{memory.text}</p>
            </div>
          </Link>
        ))}
      </div>

      <Link
        href="/"
        className="mt-8 text-pink-500 font-semibold hover:underline"
      >
        ← Back to Home
      </Link>

      <style jsx>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeUp {
          animation: fadeUp 0.8s ease forwards;
        }
      `}</style>
    </main>
  );
}
