'use client';

import { useLayoutEffect, useRef } from 'react';

const RINGS = 76;
const STEPS = 160;
const TAU = Math.PI * 2;
const angles = Array.from({ length: STEPS + 1 }, (_, step) => step / STEPS * TAU);

export function SignalArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const motion = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)');
    let tilt = -0.36;
    let target = tilt;
    let frame = 0;
    let width = 0;
    let height = 0;
    const ink = getComputedStyle(canvas).color;

    function paint() {
      if (!context || !width || !height) return;
      context.clearRect(0, 0, width, height);
      const cos = Math.cos(tilt);
      const sin = Math.sin(tilt);
      const xScale = width * .44;
      const yScale = height * .48;
      context.strokeStyle = ink;
      for (let ring = 0; ring < RINGS; ring++) {
        const phase = ring / RINGS * TAU;
        context.beginPath();
        for (let step = 0; step <= STEPS; step++) {
          const angle = angles[step];
          const radius = .86 + .23 * Math.cos(3 * angle + phase);
          const x = radius * Math.cos(angle);
          const y = radius * Math.sin(angle) * .78;
          const z = .38 * Math.sin(phase + angle * 2);
          const px = (x * cos - y * sin) * xScale + width * .5;
          const py = (x * sin + y * cos + z) * yScale + height * .5;
          if (step === 0) context.moveTo(px, py);
          else context.lineTo(px, py);
        }
        context.globalAlpha = ring % 5 === 0 ? .82 : .32;
        context.lineWidth = ring % 5 === 0 ? 1.1 : .72;
        context.stroke();
      }
    }

    function resize() {
      if (!canvas || !context) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint();
      if (width && height) canvas.dataset.ready = '';
    }

    function animate() {
      frame = 0;
      const delta = target - tilt;
      tilt += delta * .11;
      paint();
      if (Math.abs(delta) > .001 && motion.matches && !document.hidden) frame = requestAnimationFrame(animate);
    }

    function move(event: PointerEvent) {
      if (!motion.matches || !canvas || !width) return;
      target = -.36 + ((event.clientX - canvas.getBoundingClientRect().left) / width - .5) * .55;
      if (!frame) frame = requestAnimationFrame(animate);
    }

    function reset() {
      if (!motion.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        tilt = -.36;
        paint();
      }
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener('pointermove', move);
    motion.addEventListener('change', reset);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener('pointermove', move);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return <div className="signal-field" aria-hidden="true">
    <canvas className="signal-art" ref={canvasRef} />
    <div className="signal-fallback" />
  </div>;
}
