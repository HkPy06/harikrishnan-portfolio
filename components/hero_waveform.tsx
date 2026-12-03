
"use client";

import { useEffect, useRef } from "react";

/**
 * Animated, multi-layered particle waveform.
 * Pointer interaction creates localised, evolving signal distortions.
 */
export default function HeroWaveform() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let reducedMotion = motionPreference.matches;

    let frame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    let time = 0;
    let lastTime = 0;

    // Pointer interaction state.
    let pointerX = 0.5;
    let pointerY = 0.48;
    let previousPointerX = 0.5;
    let previousPointerY = 0.48;

    let hoverTarget = 0;
    let hoverStrength = 0;
    let pointerSpeed = 0;

    // --------------------------------------------------
    // RESIZE
    // --------------------------------------------------

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();

      width = bounds.width;
      height = bounds.height;

      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      render(0, false);
    };

    // --------------------------------------------------
    // POINTER TRACKING
    // --------------------------------------------------

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();

      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;

      const inside =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;

      if (!inside) {
        hoverTarget = 0;
        return;
      }

      const dx = x - previousPointerX;
      const dy = y - previousPointerY;

      pointerSpeed = Math.min(
        1,
        Math.sqrt(dx * dx + dy * dy) * 12
      );

      pointerX = x;
      pointerY = y;

      previousPointerX = x;
      previousPointerY = y;

      hoverTarget = 1;
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) {
        hoverTarget = 0;
      }
    };

    // --------------------------------------------------
    // SIGNAL GENERATION
    // --------------------------------------------------

    const signal = (
      x: number,
      strand: number,
      t: number,
      strandY = 0.48
    ) => {
      const phase = x * Math.PI * 2;

      const envelope =
        0.22 +
        0.85 * Math.exp(-Math.pow((x - 0.18) / 0.105, 2)) +
        0.62 * Math.exp(-Math.pow((x - 0.46) / 0.16, 2)) +
        0.95 * Math.exp(-Math.pow((x - 0.73) / 0.12, 2)) +
        0.38 * Math.exp(-Math.pow((x - 0.94) / 0.09, 2));

      const phaseWarp =
        phase * 1.8 +
        Math.sin(phase * 0.42 + t * 0.65) * 0.8 +
        Math.sin(phase * 0.16 - t * 0.4) * 0.45;

      const fundamental = Math.sin(
        phaseWarp + strand * 0.16 + t
      );

      const secondHarmonic = Math.sin(
        phase * 3.7 +
          strand * 0.12 -
          t * 0.75 +
          Math.sin(phase * 0.3 + t) * 0.6
      );

      const thirdHarmonic = Math.cos(
        phase * 6.1 -
          strand * 0.09 +
          t * 0.52
      );

      const fineStructure = Math.sin(
        phase * 11.5 +
          strand * 0.24 -
          t * 1.3
      );

      const modulation =
        0.82 +
        0.18 * Math.sin(phase * 0.85 - t * 0.7);

      const baseSignal =
        envelope *
        modulation *
        (
          fundamental * 0.53 +
          secondHarmonic * 0.25 +
          thirdHarmonic * 0.13 +
          fineStructure * 0.055
        );

      // ------------------------------------------------
      // LOCAL INTERACTION FIELD
      // ------------------------------------------------

      const dx = x - pointerX;
      const dy = strandY - pointerY;

      // Gaussian influence: strongest near the pointer.
      const horizontalInfluence = Math.exp(
        -(dx * dx) / (2 * 0.075 * 0.075)
      );

      const verticalInfluence = Math.exp(
        -(dy * dy) / (2 * 0.14 * 0.14)
      );

      const influence =
        horizontalInfluence *
        verticalInfluence *
        hoverStrength;

      // Multiple frequencies create irregular turbulence.
      const turbulence =
        Math.sin(
          dx * 105 - t * 8 + strand * 0.7
        ) * 0.55 +
        Math.sin(
          dx * 155 + t * 5 - strand * 0.35
        ) * 0.3 +
        Math.cos(
          dx * 48 - t * 11 + strand
        ) * 0.2;

      // Cursor movement adds extra energy to the disturbance.
      const movementEnergy = 1 + pointerSpeed * 0.8;

      const distortion =
        influence *
        turbulence *
        0.42 *
        movementEnergy;

      // A secondary ripple radiates around the pointer.
      const ripple =
        Math.sin(
          Math.sqrt(dx * dx + dy * dy) * 75 - t * 7
        ) *
        influence *
        0.12;

      return baseSignal + distortion + ripple;
    };

    // --------------------------------------------------
    // RENDER
    // --------------------------------------------------

    const render = (
      timestamp: number,
      animate = true
    ) => {
      if (!width || !height) return;

      if (lastTime) {
        time += Math.min(timestamp - lastTime, 40) * 0.00042;
      }

      lastTime = timestamp;

      // Smooth interaction transitions.
      hoverStrength +=
        (hoverTarget - hoverStrength) * 0.12;

      // Let pointer movement energy dissipate naturally.
      pointerSpeed *= 0.94;

      ctx.clearRect(0, 0, width, height);

      ctx.save();
      ctx.globalCompositeOperation = "screen";

      const gradient = ctx.createLinearGradient(
        width * 0.28,
        0,
        width,
        0
      );

      gradient.addColorStop(
        0,
        "rgba(38, 112, 255, 0.04)"
      );

      gradient.addColorStop(0.16, "#267dff");
      gradient.addColorStop(0.4, "#477cff");
      gradient.addColorStop(0.66, "#a45be4");
      gradient.addColorStop(0.84, "#e45eae");
      gradient.addColorStop(1, "#ff536e");

      const startX = width * 0.34;
      const span = width * 0.74;
      const centerY = height * 0.48;

      const strands = 48;
      const samples = Math.max(
        220,
        Math.round(width / 2.5)
      );

      const perspective = (x: number) =>
        0.48 + 0.52 * Math.sin(x * Math.PI);

      // ------------------------------------------------
      // MAIN PARTICLE MESH
      // ------------------------------------------------

      for (let strand = 0; strand < strands; strand++) {
        const strandPosition =
          strand / (strands - 1) - 0.5;

        const offset = strandPosition * height * 0.4;

        const strandY = centerY / height + offset / height;

        ctx.beginPath();

        for (let sample = 0; sample <= samples; sample++) {
          const xNorm = sample / samples;

          const displacement = signal(
            xNorm,
            strand,
            time,
            strandY
          );

          const x = startX + xNorm * span;

          const y =
            centerY +
            offset +
            displacement *
              height *
              0.115 *
              perspective(xNorm);

          if (sample === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = gradient;

        const centrality =
          1 - Math.abs(strandPosition) * 2;

        ctx.globalAlpha =
          0.075 + centrality * 0.2;

        ctx.lineWidth =
          strand % 4 === 0 ? 1.35 : 0.9;

        ctx.stroke();
      }

      // ------------------------------------------------
      // SECONDARY INTERFERENCE STRANDS
      // ------------------------------------------------

      for (let strand = 0; strand < 18; strand++) {
        const strandPosition =
          strand / 17 - 0.5;

        const offset = strandPosition * height * 0.29;

        const strandY = centerY / height + offset / height;

        ctx.beginPath();

        for (let sample = 0; sample <= samples; sample++) {
          const xNorm = sample / samples;
          const x = startX + xNorm * span;

          const primary = signal(
            xNorm,
            strand * 2.4 + 9,
            time * 0.82,
            strandY
          );

          const secondary =
            Math.sin(
              xNorm * Math.PI * 15 +
                strand * 0.4 -
                time * 1.2
            ) * 0.12;

          const y =
            centerY +
            offset +
            (primary + secondary) *
              height *
              0.075 *
              perspective(xNorm);

          if (sample === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = gradient;
        ctx.globalAlpha = 0.09;
        ctx.lineWidth = 0.65;

        ctx.stroke();
      }

      // ------------------------------------------------
      // CENTRAL HARMONIC STRUCTURES
      // ------------------------------------------------

      for (let layer = 0; layer < 5; layer++) {
        ctx.beginPath();

        for (let sample = 0; sample <= samples; sample++) {
          const xNorm = sample / samples;
          const x = startX + xNorm * span;

          const displacement = signal(
            xNorm,
            layer * 5 + 15,
            time * (1 + layer * 0.035),
            centerY / height
          );

          const harmonic =
            Math.sin(
              xNorm * Math.PI * (5 + layer * 1.4) +
                time * (0.65 + layer * 0.12)
            ) * 0.025;

          const y =
            centerY +
            (displacement + harmonic) *
              height *
              (0.13 + layer * 0.009);

          if (sample === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = gradient;
        ctx.globalAlpha = 0.32 - layer * 0.045;

        ctx.lineWidth =
          layer === 0 ? 2 : 1.15;

        ctx.shadowColor =
          layer < 2 ? "#397dff" : "#c15bdb";

        ctx.shadowBlur =
          layer === 0 ? 18 : 8;

        ctx.stroke();
      }

      ctx.shadowBlur = 0;

      // ------------------------------------------------
      // VERTICAL FILAMENTS
      // ------------------------------------------------

      const filamentStep = Math.max(
        14,
        Math.round(width / 90)
      );

      for (
        let sample = 4;
        sample < samples;
        sample += filamentStep
      ) {
        const xNorm = sample / samples;
        const x = startX + xNorm * span;

        const activity = Math.sin(
          xNorm * Math.PI * 9 - time * 0.8
        );

        if (activity < 0.35) continue;

        for (
          let strand = 0;
          strand < strands - 2;
          strand += 4
        ) {
          const positionA =
            strand / (strands - 1) - 0.5;

          const positionB =
            (strand + 3) / (strands - 1) - 0.5;

          const y1 =
            centerY +
            positionA * height * 0.4 +
            signal(
              xNorm,
              strand,
              time,
              centerY / height + positionA * 0.4
            ) *
              height *
              0.115 *
              perspective(xNorm);

          const y2 =
            centerY +
            positionB * height * 0.4 +
            signal(
              xNorm,
              strand + 3,
              time,
              centerY / height + positionB * 0.4
            ) *
              height *
              0.115 *
              perspective(xNorm);

          ctx.beginPath();
          ctx.moveTo(x, y1);
          ctx.lineTo(x, y2);

          ctx.strokeStyle = gradient;
          ctx.globalAlpha = 0.055 + activity * 0.07;
          ctx.lineWidth = 0.55;

          ctx.stroke();
        }
      }

      // ------------------------------------------------
      // GLOWING PARTICLES
      // ------------------------------------------------

      const pointStep = Math.max(
        7,
        Math.round(width / 145)
      );

      for (let strand = 0; strand < strands; strand += 2) {
        const offset =
          (strand / (strands - 1) - 0.5) *
          height *
          0.4;

        const strandY = centerY / height + offset / height;

        for (
          let sample = 0;
          sample <= samples;
          sample += pointStep
        ) {
          const xNorm = sample / samples;
          const x = startX + xNorm * span;

          const y =
            centerY +
            offset +
            signal(
              xNorm,
              strand,
              time,
              strandY
            ) *
              height *
              0.115 *
              perspective(xNorm);

          const fade =
            Math.sin(xNorm * Math.PI) * 0.75 + 0.25;

          const pulse =
            0.65 +
            0.35 *
              Math.sin(
                xNorm * Math.PI * 13 -
                  time * 2 +
                  strand
              );

          const radius =
            strand % 6 === 0 ? 1.55 : 0.9;

          ctx.beginPath();

          ctx.arc(
            x,
            y,
            radius * pulse,
            0,
            Math.PI * 2
          );

          ctx.fillStyle = gradient;
          ctx.globalAlpha = 0.2 + fade * 0.42;

          ctx.fill();
        }
      }

      // ------------------------------------------------
      // BRIGHT MOVING PARTICLES
      // ------------------------------------------------

      for (let i = 0; i < 22; i++) {
        const xNorm = (i / 22 + time * 0.035) % 1;

        const strand = (i * 7) % strands;

        const x = startX + xNorm * span;

        const offset =
          (strand / (strands - 1) - 0.5) *
          height *
          0.4;

        const strandY = centerY / height + offset / height;

        const y =
          centerY +
          offset +
          signal(
            xNorm,
            strand,
            time,
            strandY
          ) *
            height *
            0.115 *
            perspective(xNorm);

        const pulse =
          0.5 +
          0.5 * Math.sin(time * 2 + i * 1.7);

        ctx.beginPath();

        ctx.arc(
          x,
          y,
          1.1 + pulse * 1.1,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = "#b7caff";
        ctx.globalAlpha = 0.12 + pulse * 0.38;

        ctx.shadowColor = "#6b9dff";
        ctx.shadowBlur = 9;

        ctx.fill();
      }

      ctx.restore();

      if (!reducedMotion && animate) {
        frame = requestAnimationFrame(render);
      }
    };

    // --------------------------------------------------
    // MOTION PREFERENCE
    // --------------------------------------------------

    const onMotionChange = (
      event: MediaQueryListEvent
    ) => {
      reducedMotion = event.matches;

      cancelAnimationFrame(frame);
      lastTime = 0;

      if (!reducedMotion) {
        frame = requestAnimationFrame(render);
      } else {
        render(0, false);
      }
    };

    // --------------------------------------------------
    // INITIALISATION
    // --------------------------------------------------

    resize();

    if (!reducedMotion) {
      frame = requestAnimationFrame(render);
    }

    window.addEventListener("resize", resize);

    window.addEventListener(
      "pointermove",
      handlePointerMove,
      { passive: true }
    );

    window.addEventListener(
      "pointerout",
      handlePointerOut
    );

    motionPreference.addEventListener(
      "change",
      onMotionChange
    );

    // --------------------------------------------------
    // CLEANUP
    // --------------------------------------------------

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener("resize", resize);

      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      window.removeEventListener(
        "pointerout",
        handlePointerOut
      );

      motionPreference.removeEventListener(
        "change",
        onMotionChange
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-waveform-canvas"
      aria-hidden="true"
    />
  );
}
