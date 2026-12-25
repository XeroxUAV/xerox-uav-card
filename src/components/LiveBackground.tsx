import { useEffect, useRef } from "react";

interface FlowParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  isAccent: boolean;
  phase: number;
}

interface FlightPulse {
  lane: number;
  progress: number;
  speed: number;
  length: number;
  isLime: boolean;
}

export function LiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let rafId = 0;
    let pointerX = 0.5;
    let pointerY = 0.35;
    let targetPointerX = 0.5;
    let targetPointerY = 0.35;
    let scrollRatio = 0;

    let particles: FlowParticle[] = [];
    let pulses: FlightPulse[] = [];

    const initEntities = () => {
      const isCompact = width < 640;
      const particleCount = isCompact ? 26 : Math.min(58, Math.floor((width * height) / 28000));
      particles = Array.from({ length: particleCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() * 0.38 + 0.14) * (i % 3 === 0 ? -1 : 1),
        vy: (Math.random() - 0.5) * 0.24 - 0.08,
        radius: Math.random() * 1.6 + 0.9,
        alpha: Math.random() * 0.45 + 0.22,
        isAccent: i % 7 === 0,
        phase: Math.random() * Math.PI * 2,
      }));

      const pulseCount = isCompact ? 4 : 7;
      pulses = Array.from({ length: pulseCount }, (_, i) => ({
        lane: i,
        progress: Math.random(),
        speed: 0.0014 + Math.random() * 0.0014,
        length: 0.11 + Math.random() * 0.08,
        isLime: i % 2 === 0,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initEntities();
    };

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onPointerMove = (e: PointerEvent) => {
      targetPointerX = e.clientX / Math.max(1, width);
      targetPointerY = e.clientY / Math.max(1, height);
    };

    resize();
    updateScroll();

    const drawStreamlineY = (
      xNorm: number,
      laneIndex: number,
      laneCount: number,
      time: number,
      parallaxY: number,
    ) => {
      const baseFraction = 0.14 + (laneIndex / Math.max(1, laneCount - 1)) * 0.72;
      const baseY = height * baseFraction + parallaxY * (0.4 + laneIndex * 0.08);
      const waveA = Math.sin(xNorm * Math.PI * 2.4 + time * 0.42 + laneIndex * 0.78) * 34;
      const waveB = Math.cos(xNorm * Math.PI * 4.1 - time * 0.27 + laneIndex * 1.15) * 14;
      const waveC = Math.sin((xNorm + scrollRatio * 0.8) * Math.PI * 1.6 + laneIndex) * 18;
      return baseY + waveA + waveB + waveC;
    };

    const render = (now: number) => {
      const time = now * 0.001;
      pointerX += (targetPointerX - pointerX) * 0.035;
      pointerY += (targetPointerY - pointerY) * 0.035;

      ctx.clearRect(0, 0, width, height);

      const parallaxX = (pointerX - 0.5) * 26;
      const parallaxY = (pointerY - 0.5) * 20;

      // 1. Subtle forward-moving futuristic perspective telemetry grid at bottom
      const horizonY = height * 0.56 + parallaxY * 0.35;
      const vanishX = width * 0.5 + parallaxX * 1.3;
      const gridSpan = Math.max(width * 1.7, 1500);
      const rayCount = width < 640 ? 9 : 15;

      ctx.save();
      ctx.lineWidth = 1;
      for (let i = 0; i <= rayCount; i++) {
        const t = i / rayCount - 0.5;
        const bottomX = vanishX + t * gridSpan;
        const distFromCenter = 1 - Math.abs(t) * 1.65;
        const alpha = Math.max(0.03, distFromCenter * 0.19);
        const grad = ctx.createLinearGradient(vanishX, horizonY, bottomX, height);
        grad.addColorStop(0, "rgba(36, 107, 238, 0)");
        grad.addColorStop(0.35, `rgba(36, 107, 238, ${alpha * 0.85})`);
        grad.addColorStop(1, `rgba(119, 165, 255, ${alpha})`);
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY);
        ctx.lineTo(bottomX, height);
        ctx.stroke();
      }

      // Forward-scrolling perspective depth parallels
      const depthRows = width < 640 ? 6 : 9;
      const scrollPhase = (time * 0.24 + scrollRatio * 2.2) % 1;
      for (let r = 0; r < depthRows; r++) {
        const raw = (r + scrollPhase) / depthRows;
        const eased = raw * raw * raw;
        const y = horizonY + eased * (height - horizonY);
        const alpha = Math.sin(raw * Math.PI) * 0.21;
        if (alpha <= 0.005) continue;
        ctx.strokeStyle = `rgba(68, 138, 255, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Flowing aerodynamic telemetry ribbons / streamlines
      const laneCount = width < 640 ? 5 : 8;
      const segments = width < 640 ? 32 : 56;

      ctx.save();
      for (let lane = 0; lane < laneCount; lane++) {
        const isHighlightLane = lane === 2 || lane === laneCount - 2;
        const grad = ctx.createLinearGradient(0, 0, width, 0);
        if (isHighlightLane) {
          grad.addColorStop(0, "rgba(36, 107, 238, 0)");
          grad.addColorStop(0.25, "rgba(119, 165, 255, 0.3)");
          grad.addColorStop(0.55, "rgba(217, 237, 0, 0.26)");
          grad.addColorStop(0.8, "rgba(36, 107, 238, 0.26)");
          grad.addColorStop(1, "rgba(36, 107, 238, 0)");
        } else {
          grad.addColorStop(0, "rgba(36, 107, 238, 0)");
          grad.addColorStop(0.25, "rgba(36, 107, 238, 0.22)");
          grad.addColorStop(0.55, "rgba(119, 165, 255, 0.2)");
          grad.addColorStop(0.85, "rgba(36, 107, 238, 0.2)");
          grad.addColorStop(1, "rgba(36, 107, 238, 0)");
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = isHighlightLane ? 1.5 : 1.1;
        ctx.beginPath();
        for (let s = 0; s <= segments; s++) {
          const xNorm = s / segments;
          const x = xNorm * width;
          const y = drawStreamlineY(xNorm, lane, laneCount, time, parallaxY);
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();

      // 3. Glowing telemetry energy packets gliding along streamlines
      ctx.save();
      ctx.lineCap = "round";
      for (const pulse of pulses) {
        if (!prefersReduced) {
          pulse.progress += pulse.speed;
          if (pulse.progress > 1 + pulse.length) {
            pulse.progress = -pulse.length;
            pulse.lane = (pulse.lane + 1) % laneCount;
          }
        }
        const lane = pulse.lane % laneCount;
        const startNorm = Math.max(0, pulse.progress - pulse.length);
        const endNorm = Math.min(1, pulse.progress);
        if (endNorm <= startNorm) continue;

        const steps = 16;
        const startX = startNorm * width;
        const endX = endNorm * width;
        const startY = drawStreamlineY(startNorm, lane, laneCount, time, parallaxY);
        const endY = drawStreamlineY(endNorm, lane, laneCount, time, parallaxY);

        const grad = ctx.createLinearGradient(startX, startY, endX, endY);
        if (pulse.isLime) {
          grad.addColorStop(0, "rgba(217, 237, 0, 0)");
          grad.addColorStop(0.7, "rgba(217, 237, 0, 0.72)");
          grad.addColorStop(1, "rgba(248, 255, 160, 1)");
        } else {
          grad.addColorStop(0, "rgba(36, 107, 238, 0)");
          grad.addColorStop(0.7, "rgba(119, 165, 255, 0.78)");
          grad.addColorStop(1, "rgba(220, 238, 255, 1)");
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = pulse.isLime ? 2.4 : 2;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const xNorm = startNorm + ((endNorm - startNorm) * i) / steps;
          const x = xNorm * width;
          const y = drawStreamlineY(xNorm, lane, laneCount, time, parallaxY);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Bright leading node
        ctx.fillStyle = pulse.isLime ? "rgba(217, 237, 0, 0.95)" : "rgba(165, 206, 255, 0.95)";
        ctx.beginPath();
        ctx.arc(endX, endY, pulse.isLime ? 2.4 : 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 4. Autonomous swarm constellation nodes + soft proximity links
      const linkDistance = width < 640 ? 115 : 155;
      const linkDistSq = linkDistance * linkDistance;

      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy + Math.sin(time * 0.7 + p.phase) * 0.08;
          if (p.x < -30) p.x = width + 30;
          if (p.x > width + 30) p.x = -30;
          if (p.y < -30) p.y = height + 30;
          if (p.y > height + 30) p.y = -30;
        }
      }

      ctx.save();
      ctx.lineWidth = 0.85;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const ax = a.x + parallaxX * 0.35;
        const ay = a.y + parallaxY * 0.35;

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const bx = b.x + parallaxX * 0.35;
          const by = b.y + parallaxY * 0.35;
          const dx = ax - bx;
          const dy = ay - by;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            const strength = 1 - Math.sqrt(distSq) / linkDistance;
            const useLime = a.isAccent || b.isAccent;
            ctx.strokeStyle = useLime
              ? `rgba(217, 237, 0, ${strength * 0.24})`
              : `rgba(104, 156, 255, ${strength * 0.24})`;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }

        const twinkle = 0.75 + 0.25 * Math.sin(time * 1.9 + a.phase);
        ctx.fillStyle = a.isAccent
          ? `rgba(217, 237, 0, ${a.alpha * twinkle})`
          : `rgba(135, 182, 255, ${a.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(ax, ay, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 5. Soft expanding LiDAR / telemetry radar pulse in upper-left quadrant
      if (!prefersReduced) {
        const radarX = width * 0.22 + parallaxX * 0.8;
        const radarY = height * 0.32 + parallaxY * 0.6;
        const maxRadar = Math.min(width, height) * 0.42;
        for (let k = 0; k < 2; k++) {
          const progress = (time * 0.16 + k * 0.5) % 1;
          const radius = 36 + progress * maxRadar;
          const alpha = (1 - progress) * (1 - progress) * 0.2;
          ctx.strokeStyle = k === 0 ? `rgba(36, 107, 238, ${alpha})` : `rgba(217, 237, 0, ${alpha * 0.7})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(radarX, radarY, radius, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const startLoop = () => {
      if (prefersReduced) {
        render(0);
        return;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") stopLoop();
      else startLoop();
    };

    startLoop();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stopLoop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div className="live-bg" aria-hidden="true">
      <div className="live-bg-aurora live-bg-aurora-one" />
      <div className="live-bg-aurora live-bg-aurora-two" />
      <div className="live-bg-aurora live-bg-aurora-three" />
      <canvas ref={canvasRef} className="live-bg-canvas" />
      <div className="live-bg-vignette" />
    </div>
  );
}
