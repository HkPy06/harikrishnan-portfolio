
"use client";

import { useEffect, useRef } from "react";
import portraitImage from "./portrait.png";

/**
 * Static monochrome portrait with natural grayscale tonal shading.
 * Preserves the original PNG alpha channel so the transparent
 * background remains transparent and the black suit stays intact.
 */
export default function Portrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const image = new Image();
    image.src = portraitImage.src;

    let disposed = false;
    let observer: ResizeObserver | undefined;

    const clamp = (value: number, min = 0, max = 1) =>
      Math.max(min, Math.min(max, value));

    const smoothstep = (edge0: number, edge1: number, value: number) => {
      const t = clamp((value - edge0) / (edge1 - edge0));
      return t * t * (3 - 2 * t);
    };

    // Deterministic, subtly irregular texture.
    const hash = (x: number, y: number) => {
      let n = Math.imul(x ^ 0x9e3779b9, 0x85ebca6b);
      n ^= Math.imul(y ^ 0xc2b2ae35, 0x27d4eb2f);
      n = Math.imul(n ^ (n >>> 15), 0x2c1b3c6d);
      n = Math.imul(n ^ (n >>> 12), 0x297a2d39);
      n ^= n >>> 15;
      return (n >>> 0) / 4294967295;
    };

    const render = () => {
      if (disposed || !image.complete || !image.naturalWidth) return;

      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(bounds.width * dpr));
      const height = Math.max(1, Math.round(bounds.height * dpr));

      canvas.width = width;
      canvas.height = height;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Render source photograph at final resolution.
      const source = document.createElement("canvas");
      source.width = width;
      source.height = height;

      const sourceCtx = source.getContext("2d", {
        willReadFrequently: true,
      });

      if (!sourceCtx) return;

      sourceCtx.imageSmoothingEnabled = true;
      sourceCtx.imageSmoothingQuality = "high";

      const scale = Math.max(
        width / image.naturalWidth,
        height / image.naturalHeight
      );

      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;

      sourceCtx.drawImage(
        image,
        (width - drawWidth) / 2,
        (height - drawHeight) / 2,
        drawWidth,
        drawHeight
      );

      const sourcePixels = sourceCtx.getImageData(0, 0, width, height);
      const pixels = sourcePixels.data;

      // Convert to grayscale while preserving original transparency.
      for (let i = 0; i < pixels.length; i += 4) {
        const luminance =
          0.2126 * pixels[i] +
          0.7152 * pixels[i + 1] +
          0.0722 * pixels[i + 2];

        // Gentle tonal lift, preserving natural facial gradients.
        const lifted =
          clamp(
            (luminance / 255) * 1.12 +
              0.018 +
              0.045 * (1 - smoothstep(25, 90, luminance))
          ) * 255;

        const tone = Math.min(250, lifted);

        // Preserve the PNG's original alpha channel.
        // Do not recalculate transparency from pixel brightness.
        const originalAlpha = pixels[i + 3];

        pixels[i] = tone;
        pixels[i + 1] = tone;
        pixels[i + 2] = tone;
        pixels[i + 3] = originalAlpha;
      }

      ctx.putImageData(sourcePixels, 0, 0);

      // Fine, understated stipple texture.
      const spacing = 3 * dpr;
      const columns = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      ctx.save();
      ctx.fillStyle = "#ffffff";

      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const x =
            (column + 0.5) * spacing +
            (hash(column, row) - 0.5) * spacing * 0.24;

          const y =
            (row + 0.5) * spacing +
            (hash(column + 7919, row + 104729) - 0.5) *
              spacing *
              0.24;

          const ix = clamp(Math.floor(x), 0, width - 1);
          const iy = clamp(Math.floor(y), 0, height - 1);

          const index = (iy * width + ix) * 4;

          const luminance = pixels[index];
          const matte = pixels[index + 3] / 255;

          if (matte < 0.08 || luminance < 48) continue;

          const tone = smoothstep(48, 218, luminance);
          const vertical = y / height;

          const lowerFade =
            vertical > 0.82
              ? 1 - smoothstep(0.82, 1, vertical)
              : 1;

          const alpha =
            (0.075 + tone * 0.2) *
            matte *
            lowerFade;

          if (alpha < 0.025) continue;

          const radius = (0.15 + tone * 0.15) * dpr;

          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    };

    image.onload = () => {
      if (!disposed) render();
    };

    observer = new ResizeObserver(render);
    observer.observe(canvas);

    if (image.complete && image.naturalWidth) render();

    return () => {
      disposed = true;
      observer?.disconnect();
      image.onload = null;
    };
  }, []);

  return (
    <div className="portrait-wrap">
      <div className="portrait-artwork">
        <canvas
          ref={canvasRef}
          className="portrait-canvas"
          aria-label="Static monochrome photographic portrait with subtle fine stipple texture"
        />
      </div>
    </div>
  );
}
