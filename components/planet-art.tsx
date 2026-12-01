'use client';

import { useEffect, useRef } from 'react';

export function PlanetArt() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let active = true;
    let dispose: (() => void) | undefined;
    void import('@/lib/planet-scene').then(({ mountPlanetScene }) => {
      if (active) dispose = mountPlanetScene(host);
    }).catch(() => {
      delete host.dataset.rendered;
    });
    return () => {
      active = false;
      dispose?.();
    };
  }, []);

  return (
    <div className="planet-field" ref={hostRef} aria-hidden="true">
      <div className="planet-fallback"><i /><i /><i /></div>
      <canvas className="planet-canvas" />
    </div>
  );
}
