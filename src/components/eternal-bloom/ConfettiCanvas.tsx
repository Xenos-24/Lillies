"use client";

import { useEffect, useRef } from "react";

const ConfettiCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let confetti: ConfettiParticle[] = [];
    const confettiCount = 100;
    const colors = ["#E6BBC8", "#D8BFD8", "#FFD700", "#FDFBF7", "#FFB6C1"]; // Dusty Rose, Thistle, Gold, Cream, Light Pink

    const resizeCanvas = () => {
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
    };

    class ConfettiParticle {
      x: number;
      y: number;
      w: number;
      h: number;
      color: string;
      shape: "circle" | "heart";
      angle: number;
      speed: number;
      sway: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.w = Math.random() * 8 + 6;
        this.h = this.w;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.shape = Math.random() > 0.3 ? "circle" : "heart";
        this.angle = Math.random() * 2 * Math.PI;
        this.speed = Math.random() * 2 + 1;
        this.sway = Math.random() * 0.5 - 0.25;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.fillStyle = this.color;
        ctx.globalAlpha = 0.8;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        
        if (this.shape === 'heart') {
            const topCurveHeight = this.w * 0.3;
            ctx.beginPath();
            ctx.moveTo(0, topCurveHeight);
            ctx.bezierCurveTo(0, 0, -this.w / 2, 0, -this.w / 2, topCurveHeight);
            ctx.bezierCurveTo(-this.w / 2, (this.w * 2) / 3, 0, this.w, 0, this.w);
            ctx.bezierCurveTo(0, this.w, this.w / 2, (this.w * 2) / 3, this.w / 2, topCurveHeight);
            ctx.bezierCurveTo(this.w / 2, 0, 0, 0, 0, topCurveHeight);
            ctx.closePath();
            ctx.fill();
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, this.w / 2, 0, 2 * Math.PI);
            ctx.fill();
        }

        ctx.restore();
      }

      update() {
        this.y += this.speed;
        this.x += Math.sin(this.y * 0.02) * this.sway * 5;
        this.angle += 0.01;

        if (this.y > canvas.height + 20) {
          this.y = -20;
          this.x = Math.random() * canvas.width;
        }
      }
    }

    const initConfetti = () => {
      confetti = [];
      for (let i = 0; i < confettiCount; i++) {
        confetti.push(new ConfettiParticle());
      }
    };

    let animationFrameId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confetti.forEach((particle) => {
        particle.update();
        particle.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initConfetti();
    animate();

    const resizeObserver = new ResizeObserver(() => {
        resizeCanvas();
        initConfetti();
    });
    if (container) {
      resizeObserver.observe(container);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (container) {
        resizeObserver.unobserve(container);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} />
    </div>
  );
};

export default ConfettiCanvas;
