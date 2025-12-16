"use client";

import NavBar from "../../components/NavBar";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function SurpriseFireworks() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const fireworks = [];
    const particles = [];

    class Firework {
      constructor(x, y, targetY) {
        this.x = x;
        this.y = y;
        this.targetY = targetY;
        this.speed = 7;
        this.angle = Math.random() * Math.PI * 2;
      }

      update() {
        this.y -= this.speed;
        if (this.y <= this.targetY) {
          createParticles(this.x, this.y);
          return false;
        }
        return true;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "red";
        ctx.fill();
      }
    }

    class Particle {
      constructor(x, y, angle, speed) {
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.speed = speed;
        this.alpha = 1;
      }

      update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed + 0.2; // gravity
        this.alpha -= 0.02;
        return this.alpha > 0;
      }

      draw() {
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "red";
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    function createParticles(x, y) {
      const count = 30 + Math.random() * 20;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const speed = Math.random() * 5 + 2;
        particles.push(new Particle(x, y, angle, speed));
      }
    }

    function animate() {
      ctx.fillStyle = "rgba(240,193,193,0.2)"; // light pink background
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < 0.03) {
        const x = Math.random() * canvas.width;
        const targetY = Math.random() * canvas.height / 2;
        fireworks.push(new Firework(x, canvas.height, targetY));
      }

      for (let i = fireworks.length - 1; i >= 0; i--) {
        if (!fireworks[i].update()) fireworks.splice(i, 1);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        if (!particles[i].update()) particles.splice(i, 1);
      }

      fireworks.forEach(f => f.draw());
      particles.forEach(p => p.draw());

      requestAnimationFrame(animate);
    }

    animate();

    // Resize canvas on window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);

  }, []);

  return (
    <>
      <NavBar />
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0" />

      <main className="pt-24 min-h-screen flex flex-col items-center justify-center px-6 text-center relative z-10">
        <div className="max-w-2xl bg-white/90 backdrop-blur p-8 rounded-3xl shadow-xl">
          <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6">
            🎆 A Special Surprise 🎆
          </h1>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            If you are reading this, it means we reached our special day.
            Every moment, every wait, every step brought us here.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            This is not just an anniversary — it is a promise.
            A promise to care, to respect, to grow, and to stay,
            even when life becomes difficult.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Thank you for being my peace, my support, and my safe place.
            I look forward to every tomorrow with you, In Sha Allah.
          </p>

          <p className="text-xl font-semibold text-pink-600 mt-6">
            ❤️ Happy Anniversary ❤️
          </p>

          <Link
            href="/"
            className="inline-block mt-10 text-pink-600 font-semibold hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </main>
    </>
  );
}
