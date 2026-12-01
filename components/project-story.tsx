'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type Chapter = { id: string; label: string };

export function ProjectStory({ chapters, children }: { chapters: Chapter[]; children: ReactNode }) {
  const storyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number>();

  useEffect(() => {
    const story = storyRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!story || !stage || !track) return;

    const media = matchMedia('(min-width: 56rem) and (min-height: 42rem) and (prefers-reduced-motion: no-preference)');
    const panels = Array.from(track.querySelectorAll<HTMLElement>('[data-story-panel]'));
    let frame = 0;
    let distance = 0;
    let travel = 0;
    let direction = -1;
    let lastActive: number | undefined;

    function render() {
      frame = 0;
      if (!distance || !story) return;
      const progress = Math.max(0, Math.min(1, -story.getBoundingClientRect().top / distance));
      story.style.setProperty('--story-shift', `${direction * progress * travel}px`);
      story.style.setProperty('--story-progress', String(progress));
      const current = Math.round(progress * (panels.length - 1));
      if (current !== lastActive) {
        lastActive = current;
        setActive(current);
      }
    }

    function jumpTo(index: number) {
      if (!story || !distance || index < 0) return;
      const start = window.scrollY + story.getBoundingClientRect().top;
      window.scrollTo({ top: start + distance * index / (panels.length - 1), behavior: 'instant' });
      render();
    }

    function syncHash() {
      jumpTo(panels.findIndex(panel => `#${panel.id}` === location.hash));
    }

    function measure() {
      if (!story || !stage || !track) return;
      const wasPinned = story.dataset.mode === 'horizontal';
      story.dataset.mode = media.matches ? 'measure' : 'vertical';
      travel = stage.clientWidth * (panels.length - 1);
      direction = getComputedStyle(track).direction === 'rtl' ? 1 : -1;

      // Compact viewports and large text get the same complete content in normal flow.
      const fits = media.matches && travel > 0 && stage.offsetHeight <= document.documentElement.clientHeight;
      distance = fits ? Math.round(travel * 0.7) : 0;
      story.style.setProperty('--story-distance', `${distance}px`);
      story.dataset.mode = fits ? 'horizontal' : 'vertical';
      if (!fits && lastActive !== undefined) {
        lastActive = undefined;
        setActive(undefined);
      }
      if (fits && !wasPinned) syncHash();
      render();
    }

    function onScroll() {
      if (distance && !frame) frame = requestAnimationFrame(render);
    }

    function onChapterClick(event: MouseEvent) {
      if (!distance || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('[data-story-link]');
      if (!link) return;
      const index = panels.findIndex(panel => `#${panel.id}` === link.hash);
      if (index < 0) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      jumpTo(index);
      panels[index].focus({ preventScroll: true });
    }

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('hashchange', syncHash);
    media.addEventListener('change', measure);
    story.addEventListener('click', onChapterClick);
    measure();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      window.removeEventListener('hashchange', syncHash);
      media.removeEventListener('change', measure);
      story.removeEventListener('click', onChapterClick);
      delete story.dataset.mode;
    };
  }, []);

  return (
    <div className="project-story" ref={storyRef}>
      <div className="story-stage" ref={stageRef}>
        <nav className="story-nav" aria-label="Featured projects">
          <p className="story-scroll-note">Scroll down to move across projects</p>
          <ul>
            {chapters.map((chapter, index) => (
              <li key={chapter.id}>
                <a href={`#${chapter.id}`} data-story-link aria-current={active === index ? 'location' : undefined}>
                  {chapter.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="story-skip" href="#experience">Skip to experience</a>
        </nav>
        <div className="story-window">
          <div className="story-track" ref={trackRef}>{children}</div>
        </div>
        <div className="story-progress" aria-hidden="true"><div /></div>
      </div>
    </div>
  );
}
