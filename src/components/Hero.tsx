import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  Layout,
  Smartphone,
} from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export function Hero() {
  return (
    <section
      id="home"
      className="relative bg-white pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-24 border-b border-sky-100/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Typographic Hierarchy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5">
              <span className="text-xs font-semibold tracking-[0.08em] text-[#0284c7]">
                {STUDIO_INFO.roleLabel}
              </span>

              {STUDIO_INFO.availableForWork && (
                <>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0f766e]">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{STUDIO_INFO.availabilityText}</span>
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display font-bold tracking-tight text-[#0f172a] text-balance text-[clamp(2.25rem,4.3vw,3.65rem)] leading-[1.08]">
              Turning Ideas Into Powerful Digital Experiences.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
              I design and develop modern, responsive websites and web
              applications that help businesses establish a strong digital
              presence.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 btn-primary text-white text-sm sm:text-[15px] font-medium px-6 py-3 rounded-xl min-h-[44px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284c7]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 btn-secondary text-[#0f172a] text-sm sm:text-[15px] font-medium px-6 py-3 rounded-xl min-h-[44px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284c7]"
              >
                <span>Contact Me</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#0284c7]"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#475569]">
              <span>{STUDIO_INFO.brandName}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>{STUDIO_INFO.tagline}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Web Apps &amp; UI Engineering</span>
            </div>
          </div>

          {/* Right Column: Clean Browser-Style Web Development Preview */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl border border-sky-100 bg-[#f8fafc] hero-grid-bg p-3 sm:p-4 flex flex-col justify-between shadow-[0_18px_40px_-24px_rgba(15,23,42,0.14)]">
              {/* Browser Window Frame */}
              <div className="rounded-xl bg-white border border-sky-100/90 shadow-sm overflow-hidden flex-1 flex flex-col">
                {/* Browser Top Bar */}
                <div className="px-4 py-2.5 bg-[#f8fafc] border-b border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                  </div>
                  <div className="flex-1 max-w-[240px] mx-auto rounded-md bg-white border border-slate-200/80 px-3 py-1 text-center text-[11px] font-mono-tabular text-[#64748b] truncate">
                    rahats-studio / workspace
                  </div>
                  <span className="text-[11px] font-medium text-[#0284c7] whitespace-nowrap">
                    UI · Code
                  </span>
                </div>

                {/* Architectural Workspace Content */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                  {/* Top Architecture Strip */}
                  <div className="grid grid-cols-12 gap-3">
                    <div className="col-span-8 rounded-lg border border-sky-100 bg-sky-50/40 p-3.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#0f172a]">
                        <Layout className="w-4 h-4 text-[#0284c7]" aria-hidden="true" />
                        <span>Responsive Interface Architecture</span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                        Structured layouts built for mobile phones, tablets,
                        laptops, and desktop screens.
                      </p>
                    </div>

                    <div className="col-span-4 rounded-lg border border-slate-200/80 bg-white p-3.5 flex flex-col justify-between">
                      <Smartphone
                        className="w-4 h-4 text-[#0284c7]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[11px] font-medium text-[#64748b]">
                          Breakpoints
                        </p>
                        <p className="text-xs font-semibold text-[#0f172a] mt-0.5">
                          Mobile to 4K
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Code & Backend Stack Preview */}
                  <div className="rounded-lg border border-slate-200/80 bg-[#f8fafc] p-3.5">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#475569] mb-2">
                      <span className="inline-flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5 text-[#0284c7]" aria-hidden="true" />
                        <span>Application Stack</span>
                      </span>
                      <span className="font-mono-tabular text-[#64748b]">
                        Frontend + Backend
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                      <div className="rounded-md bg-white border border-slate-200/70 px-2.5 py-2 text-[#0f172a] font-medium">
                        HTML5 / CSS3
                      </div>
                      <div className="rounded-md bg-white border border-slate-200/70 px-2.5 py-2 text-[#0f172a] font-medium">
                        JavaScript / UI
                      </div>
                      <div className="col-span-2 sm:col-span-1 rounded-md bg-white border border-slate-200/70 px-2.5 py-2 text-[#0f172a] font-medium flex items-center gap-1.5">
                        <Database className="w-3.5 h-3.5 text-[#0284c7] shrink-0" aria-hidden="true" />
                        <span>PHP &amp; MySQL</span>
                      </div>
                    </div>
                  </div>

                  {/* Subtle Liquid Glass Highlighted Panel */}
                  <div className="liquid-glass-panel rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-xs sm:text-sm font-semibold text-[#0f172a]">
                        Web Development &amp; Digital Solutions
                      </p>
                      <p className="text-xs text-[#475569] mt-0.5">
                        Clean code · Accessible design · Fast delivery
                      </p>
                    </div>
                    <a
                      href="#projects"
                      className="text-xs font-semibold text-[#0284c7] hover:text-[#0369a1] whitespace-nowrap shrink-0"
                    >
                      View Work
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
