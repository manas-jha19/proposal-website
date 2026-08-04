import { useEffect, useRef } from "react";
import "./CanvasStars.css";
interface Star {
  x: number;
  y: number;
  opacity: number;
  radius: number;
  speed: number;

  direction: number;
  twinkleSpeed: number;
  vx: number;
  vy: number;
}
const CanvasStars = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    resizeCanvas();
    const STAR_COUNT = 100;
    const stars: Star[] = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * canvas.clientWidth,
      y: Math.random() * canvas.clientHeight,
      radius: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.3 + 0.1,
      opacity: Math.random(),
      direction: Math.random() > 0.5 ? 1 : -1,
      twinkleSpeed: Math.random() * 0.015 + 0.003,
      vx: (Math.random() - 0.5) * 0.05,
      vy: Math.random() * 0.04 + 0.01,
    }));
    console.log(stars);
    const drawStars = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((star) => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
        ctx.fill();
        ctx.closePath();
      });
    };

    let animateFrameId = 0;
    const animate = () => {
      stars.forEach((star) => {
        star.opacity += star.direction * star.twinkleSpeed;
        star.x += star.vx;
        star.y -= star.vy;
        if (star.opacity >= 1) {
          star.opacity = 1;
          star.direction = -1;
        }
        if (star.opacity <= 0.15) {
          star.opacity = 0.15;
          star.direction = 1;
        }
        if (star.y < 0) {
          star.y = canvas.clientHeight;
        }

        if (star.x < 0) {
          star.x = canvas.clientWidth;
        }

        if (star.x > canvas.clientWidth) {
          star.x = 0;
        }
      });
      drawStars();
      animateFrameId = requestAnimationFrame(animate);
    };
    animate();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animateFrameId);
    };
  }, []);
  return <canvas ref={canvasRef} className="canvas-stars"></canvas>;
};

export default CanvasStars;
