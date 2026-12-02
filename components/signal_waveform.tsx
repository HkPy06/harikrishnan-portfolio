
"use client";

import { useEffect, useRef } from "react";

export default function SignalWaveform() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let animationFrame = 0;
    let time = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Match the canvas dimensions to its parent container.
    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();

      if (!rect) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      draw();
    };

    // Create the blue-to-red gradient.
    const gradient = () => {
      const g = ctx.createLinearGradient(0, 0, width, 0);

      g.addColorStop(0, "#087bff");
      g.addColorStop(0.28, "#00c8ff");
      g.addColorStop(0.52, "#6865ff");
      g.addColorStop(0.76, "#d344b9");
      g.addColorStop(1, "#ff365f");

      return g;
    };

    // Generate the signal's spatial displacement.
    const wave = (x: number, z: number, t: number) => {
      const peak = (center: number, spread: number) =>
        Math.exp(-Math.pow((x - center) / spread, 2));

      const envelope =
        0.18 +
        0.9 * peak(-0.55, 0.15) +
        0.7 * peak(-0.15, 0.12) +
        0.55 * peak(0.28, 0.19);

      const oscillation =
        Math.sin(x * 10 + z * 2.8 + t) * 0.55 +
        Math.sin(x * 19 - z * 3.5 - t * 0.8) * 0.22 +
        Math.cos(x * 6 + z * 5 + t * 0.5) * 0.3;

      return oscillation * envelope;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (!width || !height) return;

      const color = gradient();

      const rows = 22;
      const columns = 150;
      const amplitude = height * 0.38;

      // Horizontal mesh lines.
      for (let row = 0; row <= rows; row++) {
        const z = (row / rows) * 2 - 1;

        ctx.beginPath();

        for (let col = 0; col <= columns; col++) {
          const x = (col / columns) * 2 - 1;

          const displacement = wave(x, z, time);

          const px =
            ((x + 1) / 2) * width +
            z * width * 0.035;

          const py =
            height * 0.5 +
            z * height * 0.105 -
            displacement * amplitude;

          if (col === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }

        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.22 + (1 - Math.abs(z)) * 0.42;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Vertical mesh lines.
      for (let col = 0; col <= columns; col += 2) {
        const x = (col / columns) * 2 - 1;

        ctx.beginPath();

        for (let row = 0; row <= rows; row++) {
          const z = (row / rows) * 2 - 1;

          const displacement = wave(x, z, time);

          const px =
            ((x + 1) / 2) * width +
            z * width * 0.035;

          const py =
            height * 0.5 +
            z * height * 0.105 -
            displacement * amplitude;

          if (row === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }

        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.16;
        ctx.lineWidth = 0.65;
        ctx.stroke();
      }

      // Central luminous signal line.
      ctx.beginPath();

      for (let col = 0; col <= columns; col++) {
        const x = (col / columns) * 2 - 1;
        const displacement = wave(x, 0, time);

        const px = ((x + 1) / 2) * width;
        const py =
          height * 0.5 -
          displacement * amplitude;

        if (col === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }

      ctx.globalAlpha = 0.75;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.shadowColor = "#398cff";
      ctx.shadowBlur = 15;
      ctx.stroke();

      // Reset drawing state.
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      // Animate only when motion is permitted.
      if (!reducedMotion) {
        time += 0.012;
        animationFrame = requestAnimationFrame(draw);
      }
    };

    resize();

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      className="signal-band"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="signal-canvas"
      />
    </section>
  );
}
