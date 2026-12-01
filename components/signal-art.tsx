'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export function SignalArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    let frame = 0;
    let time = timeRef.current;
    let last = 0;
    let visible = true;
    let pointer = 0;
    let target = 0;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(canvas);
    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      target = ((event.clientX - rect.left) / rect.width - .5) * .6;
    };
    const leave = () => { target = 0; };
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerleave', leave);
    const draw = (stamp: number) => {
      if (!paused && !reducedMotion) frame = requestAnimationFrame(draw);
      if (!visible || stamp - last < 32) return;
      last = stamp;
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(rect.width * ratio);
      const height = Math.round(rect.height * ratio);
      if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, rect.width, rect.height);
      const still = paused || reducedMotion || document.hidden;
      if (!still) time += .003;
      timeRef.current = time;
      pointer += ((still ? 0 : target) - pointer) * .04;
      const scale = Math.min(rect.width / 2.8, rect.height / 2.6);
      const tilt = -.38 + pointer;
      for (let ring = 0; ring < 76; ring++) {
        const phase = ring / 76 * Math.PI * 2;
        context.beginPath();
        for (let step = 0; step <= 150; step++) {
          const angle = step / 150 * Math.PI * 2;
          const radius = .86 + .23 * Math.cos(3 * angle + phase + time);
          const x = radius * Math.cos(angle);
          const y = radius * Math.sin(angle) * .76;
          const z = .36 * Math.sin(phase + angle * 2 + time * .7);
          const px = (x * Math.cos(tilt) - y * Math.sin(tilt)) * scale + rect.width * .52;
          const py = (x * Math.sin(tilt) + y * Math.cos(tilt) + z) * scale + rect.height * .48;
          if (step === 0) context.moveTo(px, py); else context.lineTo(px, py);
        }
        context.strokeStyle = ring % 5 === 0 ? 'rgba(29,67,220,.74)' : 'rgba(29,67,220,.27)';
        context.lineWidth = ring % 5 === 0 ? .85 : .65;
        context.stroke();
      }
    };
    const resize = new ResizeObserver(() => { if (paused || reducedMotion) draw(performance.now()); });
    resize.observe(canvas);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', leave);
    };
  }, [paused, reducedMotion]);

  return <div className="signal-art">
    <canvas ref={canvasRef} aria-hidden="true" />
    <div className="art-caption">
      <span>Generative line study</span>
      <button
        type="button"
        aria-label={reducedMotion ? 'Artwork animation paused' : paused ? 'Play artwork animation' : 'Pause artwork animation'}
        onClick={() => setPaused(!paused)}
        disabled={reducedMotion}
      >
        {paused || reducedMotion ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        <span>{reducedMotion ? 'Paused' : paused ? 'Play' : 'Pause'}</span>
      </button>
    </div>
  </div>;
}
