import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, ImageOff, X } from 'lucide-react';
import type { ProjectItem } from '../data/studioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/40 backdrop-blur-[4px]"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="liquid-glass-panel modal-animate-in rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#475569]">
              <span>{project.category}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span
                className={`inline-flex items-center gap-1.5 font-medium ${
                  project.status === 'Completed'
                    ? 'text-[#0f766e]'
                    : 'text-[#0284c7]'
                }`}
              >
                {project.status === 'Completed' ? (
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{project.status}</span>
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0f172a]"
            >
              {project.name}
            </h3>
          </div>

          <button
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-slate-200 text-[#0f172a] hover:bg-slate-50 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Screenshot or Honest Pending Frame */}
        <div className="mt-6 rounded-xl overflow-hidden border border-sky-100 bg-[#f8fafc] aspect-[16/9]">
          {project.screenshotUrl && !imgError ? (
            <img
              src={project.screenshotUrl}
              alt={`${project.name} project screenshot`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
              <ImageOff
                className="w-8 h-8 text-[#64748b] mb-2.5"
                aria-hidden="true"
              />
              <p className="font-display text-sm sm:text-base font-semibold text-[#0f172a]">
                {project.name} — Screenshot Pending
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#475569] max-w-md">
                Verified screenshots will be attached in{' '}
                <code className="font-mono-tabular text-xs">
                  src/data/studioData.ts
                </code>{' '}
                once this build is ready for visual release.
              </p>
            </div>
          )}
        </div>

        {/* Overview */}
        <div className="mt-6">
          <h4 className="font-display text-sm font-semibold text-[#0f172a]">
            Project Overview
          </h4>
          <p className="mt-2 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Development Scope */}
        <div className="mt-6 pt-5 border-t border-slate-200/70">
          <h4 className="font-display text-sm font-semibold text-[#0f172a]">
            Technical Scope
          </h4>
          <ul className="mt-2.5 space-y-2 text-sm text-[#475569]">
            {project.scopeNotes.map((note) => (
              <li key={note} className="leading-relaxed">
                • {note}
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies & Live Demo */}
        <div className="mt-6 pt-5 border-t border-slate-200/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#64748b]">Technologies</p>
            <p className="mt-1 text-sm font-medium text-[#0f172a]">
              {project.technologies.join(' · ')}
            </p>
          </div>

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 btn-primary text-white text-sm font-medium px-5 py-2.5 rounded-xl min-h-[42px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284c7]"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <p className="text-xs text-[#64748b]">
              Live demo not published yet
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
