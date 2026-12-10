import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  ImageOff,
} from 'lucide-react';
import {
  PROJECTS,
  type ProjectItem,
  type ProjectStatus,
} from '../data/studioData';

type ProjectFilter = 'All' | ProjectStatus;

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.status === activeFilter);
  }, [activeFilter]);

  const filterTabs: { id: ProjectFilter; label: string }[] = [
    { id: 'All', label: 'All Projects' },
    { id: 'In Progress', label: 'In Progress' },
    { id: 'Completed', label: 'Completed' },
  ];

  return (
    <section
      id="projects"
      className="bg-[#f8fafc] py-16 sm:py-20 lg:py-24 border-b border-sky-100/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#0284c7] mb-2">
              PORTFOLIO
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0f172a] text-balance">
              Selected Projects
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              Current web builds and editable portfolio entries with verified
              status labels, technical stacks, and preview frames.
            </p>
          </div>

          {/* Interactive Status Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by status"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-sky-100 shadow-xs self-start md:self-auto"
          >
            {filterTabs.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                    isSelected
                      ? 'bg-[#0284c7] text-white'
                      : 'text-[#475569] hover:text-[#0f172a] hover:bg-sky-50/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="studio-card rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-[#0f172a]">
              No {activeFilter.toLowerCase()} projects listed yet
            </p>
            <p className="mt-2 text-sm text-[#475569] max-w-md mx-auto">
              Update a project&apos;s status to{' '}
              <span className="font-medium text-[#0f172a]">{activeFilter}</span>{' '}
              in{' '}
              <code className="font-mono-tabular text-xs">
                src/data/studioData.ts
              </code>{' '}
              once verified.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {filteredProjects.map((project) => {
              const hasValidScreenshot =
                Boolean(project.screenshotUrl) && !failedImages[project.id];

              return (
                <article
                  key={project.id}
                  className="studio-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
                >
                  <div>
                    {/* Large Browser-Style Project Preview */}
                    <div className="rounded-xl overflow-hidden border border-sky-100 bg-white">
                      <div className="px-3.5 py-2 bg-[#f8fafc] border-b border-slate-100 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2 h-2 rounded-full bg-slate-200" />
                          <span className="w-2 h-2 rounded-full bg-slate-200" />
                          <span className="w-2 h-2 rounded-full bg-slate-200" />
                        </div>
                        <span className="text-[11px] font-mono-tabular text-[#64748b] truncate">
                          {project.liveDemoUrl
                            ? project.liveDemoUrl.replace(/^https?:\/\//, '')
                            : `${project.id} · ${project.status.toLowerCase()}`}
                        </span>
                        <span className="text-[11px] font-medium text-[#64748b]">
                          Preview
                        </span>
                      </div>

                      <div className="aspect-[16/10] bg-gradient-to-br from-[#f8fafc] to-[#eff6ff] relative">
                        {hasValidScreenshot ? (
                          <img
                            src={project.screenshotUrl!}
                            alt={`${project.name} website screenshot`}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [project.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                            <div className="w-10 h-10 rounded-xl bg-white border border-sky-100 flex items-center justify-center text-[#0284c7] mb-3 shadow-xs">
                              <ImageOff className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <p className="font-display text-base font-semibold text-[#0f172a]">
                              {project.name}
                            </p>
                            <p className="mt-1 text-xs text-[#64748b] max-w-xs leading-relaxed">
                              Screenshot pending — add a verified image path to{' '}
                              <code className="font-mono-tabular">
                                screenshotUrl
                              </code>{' '}
                              in{' '}
                              <code className="font-mono-tabular">
                                studioData.ts
                              </code>
                              .
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Metadata Line (Unboxed Text) */}
                    <div className="mt-5 px-1 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                      <span className="text-[#475569]">{project.category}</span>
                      <span
                        className={`inline-flex items-center gap-1.5 font-medium ${
                          project.status === 'Completed'
                            ? 'text-[#0f766e]'
                            : 'text-[#0284c7]'
                        }`}
                      >
                        {project.status === 'Completed' ? (
                          <CheckCircle2
                            className="w-3.5 h-3.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{project.status}</span>
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div className="mt-2 px-1">
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0f172a]">
                        {project.name}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                        {project.summary}
                      </p>
                      <p className="mt-3 text-xs sm:text-sm font-medium text-[#0f172a]">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 pt-4 mx-1 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284c7] hover:text-[#0369a1] transition-colors py-1.5 px-2 -ml-2 rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 btn-secondary text-[#0f172a] text-xs sm:text-sm font-medium px-3.5 py-2 rounded-xl whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#0284c7]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
