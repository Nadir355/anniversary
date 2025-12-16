"use client";

import Link from "next/link";
import NavBar from "../../components/NavBar";

export default function Travel() {
  const trips = [
    {
      name: "Switzerland",
      image: "/1.jpeg",
      emoji: "✈️",
      description:
        "We will explore the breathtaking mountains, serene lakes, and charming villages. Every moment together will turn into a beautiful memory we will cherish forever. ❤️",
    },
    {
      name: "Nepal",
      image: "/2.jpeg",
      emoji: "🏔️",
      description:
        "We will wander through the majestic Himalayas, visit peaceful monasteries, and feel the magic of nature together. Every adventure will bring us closer. 💕",
    },
    {
      name: "Iran",
      image: "/3.jpeg",
      emoji: "❄️",
      description:
        "We will visit during snowfall, enjoy the serene winter landscapes, and experience the magical scenery. Every moment will feel like a dream. 💖",
      // snow removed
    },
    {
      name: "Japan",
      image: "/4.jpg",
      emoji: "🌸",
      description:
        "We will stroll under blooming cherry blossoms, explore beautiful gardens, and capture the serenity and beauty of spring. Each day will be peaceful and memorable. 💕",
    },
    {
      name: "Italy",
      image: "/5.webp",
      emoji: "🍇",
      description:
        "We will wander the scenic streets of Venice and the rolling hills of Tuscany, enjoy delicious local food, and watch stunning sunsets. Every view will be unforgettable. ❤️",
    },
    {
      name: "Maldives",
      image: "/6.jpeg",
      emoji: "🏝️",
      description:
        "We will relax on pristine beaches, enjoy turquoise waters, and watch the sun set over the ocean. Nature will make every moment magical. 💖",
      wave: true,
    },
  ];

  return (
    <>
      <NavBar />
      
      <main className="pt-24 min-h-screen flex flex-col items-center justify-start px-6 text-center bg-pink-50 space-y-10">
        <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-8 drop-shadow">
          🌍 Our Travel Adventures 🌍
        </h1>

        <div className="max-w-3xl w-full space-y-10">
          {trips.map((trip, index) => (
            <div
              key={index}
              className={`relative rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition-transform duration-500 opacity-0 animate-fadeUp ${
                trip.wave ? "wave-card" : ""
              }`}
              style={{ animationDelay: `${index * 0.3}s`, animationFillMode: "forwards" }}
            >
              <img
                src={trip.image}
                alt={trip.name}
                className="w-full h-64 md:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex flex-col justify-end p-6">
                <h2 className="text-2xl font-bold text-white drop-shadow-md mb-2">
                  {trip.name} Adventures {trip.emoji}
                </h2>
                <p className="text-white text-lg md:text-xl drop-shadow-sm">
                  {trip.description}
                </p>
              </div>
              {/* Emojis */}
              <span className="absolute text-3xl animate-bounce top-4 left-4">{trip.emoji}</span>
              <span className="absolute text-3xl animate-bounce bottom-4 right-6">💞</span>
            </div>
            
          ))}
        </div>
        <Link
        href="/"
        className="mt-8 px-6 py-2 bg-pink-200 text-pink-700 font-semibold rounded-full hover:bg-pink-300 transition-colors duration-300"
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

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .animate-bounce {
          animation: bounce 2s infinite;
        }

        /* Gentle wave animation for Maldives */
        .wave-card::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 200%;
          height: 50%;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 40%;
          animation: wave 6s infinite linear;
        }

        @keyframes wave {
          0% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-10px); }
          100% { transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </>
  );
}
