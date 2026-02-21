"use client";

import { useEffect, useRef } from "react";

export default function NeonCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles: any[] = [];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    const createParticle = (x: number, y: number) => {
      particles.push({
        x,
        y,
        size: Math.random() * 6 + 2,
        life: 100,
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        const colors = [
          `rgba(139, 92, 246, ${p.life / 100})`,
          `rgba(59, 130, 246, ${p.life / 100})`,
        ];

        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        ctx.fillRect(p.x, p.y, p.size, p.size);

        p.life -= 3;
        p.size *= 0.96;

        if (p.life <= 0) {
          particles.splice(i, 1);
        }
      }

      requestAnimationFrame(draw);
    };

    draw();

    const handleMove = (e: MouseEvent) => {
      createParticle(e.clientX, e.clientY);
    };

    const handleClick = (e: MouseEvent) => {
      for (let i = 0; i < 20; i++) {
        particles.push({
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 8 + 4,
          life: 120,
        });
      }
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999]"
    />
  );
}