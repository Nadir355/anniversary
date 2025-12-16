"use client";

import { useEffect, useRef } from "react";

export default function MagicalRomanticBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#ffb6c1", "#ffc0cb", "#ff69b4", "#ff7f50", "#f0c1c1"];
    const hearts = [];
    const pops = [];
    const petals = [];

    // Hearts
    for (let i = 0; i < 40; i++) {
      hearts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 20 + 10,
        speed: Math.random() * 0.5 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        sway: Math.random() * 0.5 + 0.5,
        swirlAngle: Math.random() * Math.PI * 2, // new
        swirlRadius: Math.random() * 20 + 10, // new
        swirlSpeed: Math.random() * 0.03 + 0.01, // new
      });
    }

    // Petals
    for (let i = 0; i < 20; i++) {
      petals.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 15 + 10,
        speed: Math.random() * 0.2 + 0.05,
        sway: Math.random() * 1,
        color: "#ffe4e1",
      });
    }

    function drawHeart(x, y, size, color) {
      ctx.save();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x, y - size / 2, x - size, y - size / 2, x - size, y);
      ctx.bezierCurveTo(x - size, y + size / 2, x, y + size, x, y + size * 1.3);
      ctx.bezierCurveTo(x, y + size, x + size, y + size / 2, x + size, y);
      ctx.bezierCurveTo(x + size, y - size / 2, x, y - size / 2, x, y);
      ctx.fill();
      ctx.restore();
    }

    function drawPop(x, y, color, alpha, radius) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * 2 * Math.PI;
        const px = x + Math.cos(angle) * radius;
        const py = y + Math.sin(angle) * radius;
        ctx.lineTo(px, py);
      }
      ctx.fill();

      // Glow effect
      ctx.shadowBlur = 15;
      ctx.shadowColor = color;

      // Salva text
      ctx.font = "bold 18px Arial";
      ctx.fillStyle = "#ffffff";
      ctx.fillText("Salva", x - 20, y - 10);
      ctx.restore();
    }

    function drawPetal(p) {
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.size / 2, p.size / 3, Math.sin(p.x + p.y), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function animate() {
      // Gradient background
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, `rgba(255, 192, 203, 0.3)`);
      grad.addColorStop(1, `rgba(255, 228, 225, 0.3)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Hearts with swirl motion
      hearts.forEach(h => {
        const swirlX = h.swirlRadius * Math.cos(h.swirlAngle);
        h.swirlAngle += h.swirlSpeed;

        drawHeart(h.x + swirlX, h.y, h.size, h.color);
        h.y += h.speed;
        if (h.y > canvas.height + 30) h.y = -30;

        // Random pops
        if (Math.random() < 0.003) {
          pops.push({ x: h.x + swirlX, y: h.y, color: h.color, alpha: 1, radius: 1 });
        }
      });

      // Draw pops
      for (let i = pops.length - 1; i >= 0; i--) {
        const p = pops[i];
        drawPop(p.x, p.y, p.color, p.alpha, p.radius);
        p.radius += 0.5;
        p.alpha -= 0.03;
        if (p.alpha <= 0) pops.splice(i, 1);
      }

      // Petals
      petals.forEach(p => {
        drawPetal(p);
        p.y += p.speed;
        p.x += Math.sin(p.y / 50 + p.sway) * 0.3;
        if (p.y > canvas.height + 20) p.y = -20;
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none"
    />
  );
}
