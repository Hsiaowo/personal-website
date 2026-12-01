'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';

const HOLD = 0.1;
const END_HOLD = 0.48;
const SCROLL_RESPONSE_MS = 100;

function ease(progress: number) {
  const x = Math.min(1, Math.max(0, (progress - HOLD) / (1 - 2 * HOLD)));
  return x * x * (3 - 2 * x);
}

export function ProjectStory({ children }: { children: ReactNode }) {
  const storyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const story = storyRef.current;
    const stage = stageRef.current;
    if (!story || !stage) return;
    const scenes = Array.from(stage.querySelectorAll<HTMLElement>('[data-scene]'));
    const motion = matchMedia('(min-height: 26rem) and (prefers-reduced-motion: no-preference)');
    let stride = 0;
    let frame = 0;
    let previous: HTMLElement[] = [];
    let fieldIndex = -1;
    let lastPosition = -1;
    let renderedPosition = 0;
    let lastTime = 0;
    let mounted = true;
    let surfaces: string[] = [];

    function paint(time = 0, immediate = false) {
      frame = 0;
      if (!stride || !story || !stage) return;
      const last = scenes.length - 1;
      const target = Math.max(0, Math.min(last, -story.getBoundingClientRect().top / stride));
      const delta = target - renderedPosition;
      if (immediate || Math.abs(delta) > 2.5 || Math.abs(delta) < .001) {
        renderedPosition = target;
      } else {
        const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16;
        renderedPosition += delta * (1 - Math.exp(-elapsed / SCROLL_RESPONSE_MS));
      }
      const position = renderedPosition;
      lastTime = position === target ? 0 : time;
      if (position !== target) frame = requestAnimationFrame(paint);
      if (position === lastPosition) return;
      lastPosition = position;
      const index = Math.floor(position);
      const blend = ease(position - index);
      const from = scenes[index];
      const to = scenes[Math.min(index + 1, last)];
      const current = blend === 0 || from === to ? [from] : [from, to];
      for (const scene of previous) {
        if (!current.includes(scene)) scene.removeAttribute('data-visible');
      }
      previous = current;

      from.setAttribute('data-visible', '');
      from.style.setProperty('--scene-opacity', String(1 - blend));
      from.style.setProperty('--scene-x', index === 0 ? '0%' : `${-blend * 25}%`);
      from.style.setProperty('--scene-y', '0px');
      if (current.length === 2) {
        to.setAttribute('data-visible', '');
        to.style.setProperty('--scene-opacity', String(blend));
        to.style.setProperty('--scene-x', index === 0 ? '0%' : `${(1 - blend) * 25}%`);
        to.style.setProperty('--scene-y', index === 0 ? `${(1 - blend) * 28}px` : '0px');
      }
      if (fieldIndex !== index) {
        stage.style.setProperty('--field-from', surfaces[index]);
        stage.style.setProperty('--field-to', surfaces[Math.min(index + 1, last)]);
        fieldIndex = index;
      }
      stage.style.setProperty('--field-mix', `${blend * 100}%`);
    }

    function schedulePaint() {
      if (stride && !frame) frame = requestAnimationFrame(paint);
    }

    function jumpTo(hash: string) {
      if (!stride || !story) return false;
      const index = scenes.findIndex(scene => scene.id && hash === '#' + scene.id);
      if (index < 0) return false;
      const top = window.scrollY + story.getBoundingClientRect().top;
      window.scrollTo({ top: top + stride * index, behavior: 'instant' });
      cancelAnimationFrame(frame);
      paint(0, true);
      return true;
    }

    function syncHash() {
      jumpTo(location.hash);
    }

    function handleAnchor(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || !jumpTo(link.hash)) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      document.getElementById(link.hash.slice(1))?.querySelector<HTMLElement>('[tabindex="-1"]')?.focus({ preventScroll: true });
    }

    function measure() {
      if (!mounted || !story || !stage) return;
      const oldStride = stride;
      const offset = -story.getBoundingClientRect().top;
      const progress = oldStride ? offset / oldStride : 0;
      if (motion.matches) story.dataset.pinned = '';
      const viewport = stage.clientHeight;
      const fits = motion.matches && scenes.every(scene => scene.scrollHeight <= viewport + 2);
      if (!fits) {
        stride = 0;
        delete story.dataset.pinned;
        if (oldStride && progress > 0 && progress < scenes.length - 1 + END_HOLD) {
          scenes[Math.min(Math.round(progress), scenes.length - 1)].scrollIntoView({ block: 'start' });
        }
        return;
      }
      stride = Math.round(viewport * 0.76);
      surfaces = scenes.map(scene => getComputedStyle(scene).getPropertyValue('--scene-field').trim());
      story.style.setProperty('--story-travel', `${stride * (scenes.length - 1 + END_HOLD)}px`);
      fieldIndex = -1;
      lastPosition = -1;
      if (!oldStride) syncHash();
      if (oldStride && oldStride !== stride && offset > 0 && progress <= scenes.length - 1 + END_HOLD) {
        const start = window.scrollY - offset;
        window.scrollTo({ top: start + progress * stride, behavior: 'instant' });
      }
      cancelAnimationFrame(frame);
      paint(0, true);
    }

    measure();
    void document.fonts?.ready.then(measure);
    motion.addEventListener('change', measure);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', schedulePaint, { passive: true });
    window.addEventListener('hashchange', syncHash);
    document.addEventListener('click', handleAnchor);

    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', measure);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', schedulePaint);
      window.removeEventListener('hashchange', syncHash);
      document.removeEventListener('click', handleAnchor);
      delete story.dataset.pinned;
    };
  }, []);

  return <div className="project-story" ref={storyRef}>
    <div className="story-stage" ref={stageRef}>{children}</div>
  </div>;
}
