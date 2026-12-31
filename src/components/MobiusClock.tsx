import { useEffect, useRef, useState } from 'react';
import type { ProjectItem } from '../data/projects';
import { ProjectScreenArt } from './ProjectScreenArt';

interface MobiusClockProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  paused: boolean;
  modalOpen: boolean;
}

export function MobiusClock({
  projects,
  onSelectProject,
  paused,
  modalOpen,
}: MobiusClockProps) {
  const faceRef = useRef<HTMLDivElement | null>(null);
  const hourRef = useRef<HTMLDivElement | null>(null);
  const minRef = useRef<HTMLDivElement | null>(null);
  const secRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  // Keep dynamic refs out of React render loop for 60fps compositor smoothness
  const liveState = useRef({
    paused,
    modalOpen,
    hoveredIndex: -1,
    focusedIndex: -1,
    phase: 0,
    lastTime: 0,
    tx: 0,
    ty: 0,
    cx: 0,
    cy: 0,
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    dragRx: 0,
    dragRy: 0,
    curDragRx: 0,
    curDragRy: 0,
    cards: projects.map((_, i) => ({
      angle: i * (360 / projects.length),
      scale: 1,
      z: 0,
      flat: 0,
    })),
  });

  useEffect(() => {
    liveState.current.paused = paused;
  }, [paused]);

  useEffect(() => {
    liveState.current.modalOpen = modalOpen;
  }, [modalOpen]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const tick = (t: number) => {
      const s = liveState.current;
      const dt = s.lastTime ? Math.min(t - s.lastTime, 50) : 16;
      s.lastTime = t;

      // Real-time sweeping hands
      const now = new Date();
      const sec = now.getSeconds() + now.getMilliseconds() / 1000;
      const min = now.getMinutes() + sec / 60;
      const hr = (now.getHours() % 12) + min / 60;

      if (hourRef.current) hourRef.current.style.transform = `rotate(${hr * 30}deg)`;
      if (minRef.current) minRef.current.style.transform = `rotate(${min * 6}deg)`;
      if (secRef.current) secRef.current.style.transform = `rotate(${sec * 6}deg)`;

      const holdingCard = s.hoveredIndex !== -1 || s.focusedIndex !== -1;
      if (!prefersReduced && !s.paused && !holdingCard && !s.dragging && !s.modalOpen) {
        s.phase = (s.phase + dt * 0.028) % 360;
      }

      if (!prefersReduced && faceRef.current) {
        s.cx += (s.tx - s.cx) * 0.06;
        s.cy += (s.ty - s.cy) * 0.06;
        if (!s.dragging) {
          s.dragRx *= 0.94;
          s.dragRy *= 0.94;
        }
        s.curDragRx += (s.dragRx - s.curDragRx) * 0.12;
        s.curDragRy += (s.dragRy - s.curDragRy) * 0.12;

        const rx = -s.cy * 24 + s.curDragRx + Math.sin(t / 2700) * 7.5;
        const ry = s.cx * 28 + s.curDragRy + Math.cos(t / 3300) * 9.5;
        faceRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      }

      s.cards.forEach((card, i) => {
        const el = cardRefs.current[i];
        if (!el) return;

        const held = s.hoveredIndex === i || s.focusedIndex === i;
        const targetScale = held ? 1.24 : 1;
        const targetZ = held ? 7.5 : 0;
        const targetFlat = held ? 1 : 0;

        card.scale += (targetScale - card.scale) * 0.16;
        card.z += (targetZ - card.z) * 0.16;
        card.flat += (targetFlat - card.flat) * 0.16;

        // True Möbius half-twist around the ring: 180° twist over 360° circle
        const mobiusTwist = prefersReduced ? 0 : (card.angle * 0.5 + s.phase) % 360;
        const nearestFlat = Math.round(mobiusTwist / 180) * 180;
        const twist = mobiusTwist + (nearestFlat - mobiusTwist) * card.flat;

        el.style.zIndex = held ? '24' : '1';
        el.style.transform = `translate(-50%, -50%) rotateZ(${card.angle}deg) translateY(-38cqw) translateZ(${card.z}cqw) rotateX(${twist}deg) scale(${card.scale})`;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const handlePointerMove = (e: PointerEvent) => {
      const s = liveState.current;
      if (s.dragging) {
        const dx = e.clientX - s.startX;
        const dy = e.clientY - s.startY;
        if (Math.hypot(dx, dy) > 5) s.moved = true;
        s.dragRy = Math.max(-55, Math.min(55, dx * 0.35));
        s.dragRx = Math.max(-45, Math.min(45, -dy * 0.35));
        return;
      }
      if (e.pointerType !== 'mouse' || !faceRef.current) return;
      const r = faceRef.current.getBoundingClientRect();
      s.tx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / Math.max(r.width, 1)));
      s.ty = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / Math.max(r.height, 1)));
    };

    const handlePointerUp = () => {
      if (!liveState.current.dragging) return;
      liveState.current.dragging = false;
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const s = liveState.current;
    s.dragging = true;
    s.moved = false;
    s.startX = e.clientX;
    s.startY = e.clientY;
    setIsDragging(true);
  };

  return (
    <div
      className="mobius-clock w-full max-w-[36rem] mx-auto"
      role="region"
      aria-label="Interactive 3D Möbius clock showcasing twelve portfolio projects"
    >
      <div
        ref={faceRef}
        className={`mobius-face ${isDragging ? 'is-dragging' : ''}`}
        onPointerDown={handlePointerDown}
      >
        <div className="mobius-hands" aria-hidden="true">
          <div ref={hourRef} className="mobius-hand mobius-hand-h" />
          <div ref={minRef} className="mobius-hand mobius-hand-m" />
          <div ref={secRef} className="mobius-hand mobius-hand-s" />
          <div className="mobius-pivot" />
        </div>

        {projects.map((project, index) => (
          <button
            key={project.id}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            type="button"
            className="mobius-card"
            style={{ '--c': project.color } as React.CSSProperties}
            aria-label={`Open ${project.title}`}
            onPointerEnter={() => {
              liveState.current.hoveredIndex = index;
            }}
            onPointerLeave={() => {
              if (liveState.current.hoveredIndex === index) {
                liveState.current.hoveredIndex = -1;
              }
            }}
            onFocus={() => {
              liveState.current.focusedIndex = index;
            }}
            onBlur={() => {
              if (liveState.current.focusedIndex === index) {
                liveState.current.focusedIndex = -1;
              }
            }}
            onClick={() => {
              if (liveState.current.moved) return;
              onSelectProject(project);
            }}
          >
            {/* Front face */}
            <span className="mobius-side mobius-front block">
              <span className="absolute inset-0 block">
                <ProjectScreenArt project={project} />
              </span>
              <span
                className="relative z-10 flex flex-col justify-between h-full p-[1.25cqw] pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(6,8,14,0.48) 0%, transparent 32%, transparent 56%, rgba(6,8,14,0.92) 100%)',
                }}
              >
                <span className="flex items-center justify-between gap-[0.6cqw] text-[length:max(6.5px,1.25cqw)] leading-none text-white/85">
                  <span className="truncate font-medium tracking-[0.02em]">{project.tag}</span>
                  <span className="font-mono-num shrink-0 text-white/70">{project.num}</span>
                </span>
                <span className="font-semibold leading-[1.12] tracking-[-0.015em] text-[length:max(8px,1.95cqw)] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
                  {project.cardTitle}
                </span>
              </span>
            </span>

            {/* Back face (revealed smoothly across the Möbius 180° flip) */}
            <span className="mobius-side mobius-back block">
              <span className="absolute inset-0 block opacity-35 saturate-70 brightness-80">
                <ProjectScreenArt project={project} />
              </span>
              <span
                className="relative z-10 flex flex-col justify-between h-full p-[1.25cqw] pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(10,10,16,0.58) 0%, rgba(10,10,16,0.22) 45%, rgba(10,10,16,0.94) 100%)',
                }}
              >
                <span className="flex items-center justify-between gap-[0.6cqw] text-[length:max(6.5px,1.25cqw)] leading-none text-white/75">
                  <span className="truncate font-medium tracking-[0.02em]">{project.tag}</span>
                  <span className="font-mono-num shrink-0 text-white/60">{project.num}</span>
                </span>
                <span
                  className="font-semibold leading-[1.12] tracking-[-0.015em] text-[length:max(8px,1.95cqw)]"
                  style={{ color: `color-mix(in oklab, ${project.color} 42%, #ffffff)` }}
                >
                  {project.cardTitle}
                </span>
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
