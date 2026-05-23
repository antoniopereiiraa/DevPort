
import React, { useCallback, useEffect, useRef, useState } from 'react';

type Particle = {
  id: number;
  x: number;
  y: number;
  label: string;
  color: string;
  driftX: number;
};

const TECH_ICONS = [
  { label: 'JS', color: '#f7df1e' },
  { label: 'TS', color: '#3178c6' },
  { label: 'PY', color: '#3776ab' },
  { label: 'Go', color: '#00add8' },
  { label: 'CSS', color: '#264de4' },
  { label: 'HTML', color: '#e34c26' },
  { label: 'SQL', color: '#f29111' },
  { label: 'Rust', color: '#dea584' },
  { label: 'Java', color: '#ed8b00' },
  { label: 'C#', color: '#68217a' },
  { label: 'PHP', color: '#777bb4' },
  { label: 'React', color: '#61dafb' },
] as const;

const MAX_PARTICLES = 24;
const SPAWN_INTERVAL_MS = 90;

const BackgroundDecor: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [pointer, setPointer] = useState({ x: -9999, y: -9999, active: false });
  const idRef = useRef(0);
  const lastSpawnRef = useRef(0);
  const reducedMotionRef = useRef(false);

  const spawnParticle = useCallback((clientX: number, clientY: number) => {
    const now = Date.now();
    if (now - lastSpawnRef.current < SPAWN_INTERVAL_MS) return;
    lastSpawnRef.current = now;

    const icon = TECH_ICONS[Math.floor(Math.random() * TECH_ICONS.length)];
    const driftX = (Math.random() - 0.5) * 80;

    const id = idRef.current++;
    const particle: Particle = {
      id,
      x: clientX,
      y: clientY,
      label: icon.label,
      color: icon.color,
      driftX,
    };

    setParticles((prev) => {
      const next = [...prev, particle];
      return next.length > MAX_PARTICLES ? next.slice(-MAX_PARTICLES) : next;
    });

    window.setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== id));
    }, 1150);
  }, []);

  const handlePointer = useCallback(
    (clientX: number, clientY: number) => {
      setPointer({ x: clientX, y: clientY, active: true });
      if (!reducedMotionRef.current) spawnParticle(clientX, clientY);
    },
    [spawnParticle],
  );

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onMove = (e: MouseEvent) => handlePointer(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) handlePointer(t.clientX, t.clientY);
    };
    const onLeave = () => setPointer((p) => ({ ...p, active: false }));

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('touchstart', onTouch);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [handlePointer]);

  return (
    <div
      ref={containerRef}
      className="mesh-bg"
      aria-hidden="true"
      style={
        {
          '--mouse-x': `${pointer.x}px`,
          '--mouse-y': `${pointer.y}px`,
        } as React.CSSProperties
      }
    >
      {/* Blobs só no tema claro — escuro usa cor sólida */}
      <div className="blob blob-1 dark:hidden" />
      <div className="blob blob-2 dark:hidden" />
      <div className="blob blob-3 dark:hidden" />

      {/* Brilho suave que segue o cursor/toque (modo escuro) */}
      <div
        className={`pointer-spotlight dark:opacity-100 opacity-0 transition-opacity duration-300 ${
          pointer.active ? 'pointer-spotlight--on' : ''
        }`}
      />

      {/* Grade de pontos */}
      <div
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Ícones de linguagens ao mover */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="tech-particle"
          style={
            {
              left: p.x,
              top: p.y,
              '--particle-color': p.color,
              '--drift-x': `${p.driftX}px`,
            } as React.CSSProperties
          }
        >
          {p.label}
        </span>
      ))}
    </div>
  );
};

export default BackgroundDecor;
