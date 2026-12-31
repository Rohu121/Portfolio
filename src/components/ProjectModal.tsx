import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { IrctcPrototype } from './IrctcPrototype';
import { ProjectScreenArt } from './ProjectScreenArt';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onJumpToWork: () => void;
  onJumpToContact: () => void;
}

export function ProjectModal({
  project,
  onClose,
  onJumpToWork,
  onJumpToContact,
}: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isPrototype = Boolean(project.startScreen);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#06060a]/80 backdrop-blur-md flex items-center justify-center p-4 animate-modal-fade"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl max-h-[92dvh] overflow-y-auto bg-[#14141c] border border-[#2a2936] rounded-2xl shadow-[0_28px_70px_rgba(0,0,0,0.72)] p-5 sm:p-6 animate-modal-panel">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-[#a990ff] mb-1">
              {project.meta}
            </p>
            <h3
              id="project-modal-title"
              className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#f0eff5] leading-tight"
            >
              {project.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-full bg-[#1e1e28] hover:bg-[#2a2a38] border border-[#2f2e3c] text-[#f0eff5] grid place-items-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Media Preview or Live Interactive IRCTC Prototype */}
        <div
          className={`w-full rounded-xl overflow-hidden border border-white/10 mb-5 ${
            isPrototype
              ? 'h-[clamp(520px,68dvh,650px)] bg-[#07090d]'
              : 'aspect-[16/10] bg-[#0b0d14]'
          }`}
        >
          {isPrototype && project.startScreen ? (
            <IrctcPrototype initialScreen={project.startScreen} />
          ) : (
            <ProjectScreenArt project={project} />
          )}
        </div>

        <p className="text-[15.5px] leading-relaxed text-[#f0eff5] mb-3 max-w-[66ch]">
          {project.summary}
        </p>

        <ul className="space-y-1.5 text-[14.5px] text-[#9e9cae] list-disc pl-5 mb-5">
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        <div className="pt-4 border-t border-[#272630] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[13px] text-[#9e9cae]">
            {project.tools.join(' · ')}
          </p>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {project.figmaUrl && (
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#313040] hover:border-[#a990ff] text-[13.5px] font-medium text-[#f0eff5] transition-colors whitespace-nowrap shrink-0"
              >
                Open in Figma
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onJumpToWork}
              className="px-4 py-2 rounded-full border border-[#313040] hover:border-white/30 text-[13.5px] font-medium text-[#f0eff5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              All selected work
            </button>
            <button
              type="button"
              onClick={onJumpToContact}
              className="px-4 py-2 rounded-full bg-[#a990ff] hover:bg-[#b8a3ff] text-[#110d1e] text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Discuss a project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
