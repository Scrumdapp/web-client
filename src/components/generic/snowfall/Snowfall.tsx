import { useEffect, useRef } from "react";

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);

const FLAKE_COUNT = 70;

const Snowfall = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];

    const resize = () => {
      const newWidth = window.innerWidth;
      const newHeight = window.innerHeight;

      if (width > 0 && height > 0) {
        const scaleX = newWidth / width;
        const scaleY = newHeight / height;

        for (const f of flakes) {
          f.x *= scaleX;
          f.y *= scaleY;
        }
      }

      width = canvas.width = newWidth;
      height = canvas.height = newHeight;
      ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    };
    resize();
    window.addEventListener("resize", resize);

    const createFlake = (): Flake => {
      const r = rand(1, 3);

      return {
        x: rand(0, width),
        y: rand(0, height),
        r,
        speed: r * 20,
        drift: rand(10, 30),
        phase: rand(0, Math.PI * 2),
      };
    };

    flakes = Array.from({ length: FLAKE_COUNT }, createFlake);

    let last = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.y += f.speed * dt;
        f.phase += dt;

        const x = f.x + Math.sin(f.phase) * f.drift;

        if (f.y > height + f.r) {
          f.y = -f.r;
          f.x = rand(0, width);
        }

        ctx.beginPath();
        ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
};

export default Snowfall;
