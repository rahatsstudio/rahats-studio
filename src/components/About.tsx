import {
  Braces,
  Code2,
  Database,
  Layers,
  MonitorSmartphone,
  Server,
  Sparkles,
} from 'lucide-react';

const STACK_HIGHLIGHTS = [
  { label: 'HTML5 & CSS3', detail: 'Semantic, responsive layouts', icon: Code2 },
  { label: 'JavaScript', detail: 'Interactive client interfaces', icon: Braces },
  { label: 'PHP', detail: 'Structured server-side logic', icon: Server },
  { label: 'MySQL', detail: 'Relational database architecture', icon: Database },
  { label: 'UI/UX Design', detail: 'Clear hierarchy & usability', icon: Layers },
  { label: 'AI-Assisted Workflows', detail: 'Modern build & API integration', icon: Sparkles },
];

export function About() {
  return (
    <section
      id="about"
      className="bg-[#f8fafc] py-16 sm:py-20 lg:py-24 border-b border-sky-100/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: About Introduction */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#0284c7] mb-2">
              ABOUT
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0f172a] text-balance">
              About Rahats Studio
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#334155] leading-relaxed">
              Rahats Studio focuses on building modern websites and web
              applications using modern frontend technologies, PHP, MySQL, and
              AI-assisted development workflows.
            </p>

            <div className="mt-8 divide-y divide-slate-200/80 border-t border-slate-200/80">
              <div className="py-4">
                <h3 className="font-display text-sm sm:text-base font-semibold text-[#0f172a]">
                  Clean Engineering &amp; Readability
                </h3>
                <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                  Every project prioritizes structured code, accessible text
                  contrast, and responsive layouts that perform smoothly on mobile
                  phones and desktop monitors alike.
                </p>
              </div>
              <div className="py-4">
                <h3 className="font-display text-sm sm:text-base font-semibold text-[#0f172a]">
                  Practical Full-Stack Delivery
                </h3>
                <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                  From focused business websites to custom PHP &amp; MySQL
                  platforms and admin dashboards, interfaces are designed around
                  real operational clarity.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Developer Information Panel with Technology Icons */}
          <div className="lg:col-span-6">
            <div className="studio-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100">
                <div>
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#0284c7]">
                    DEVELOPER PROFILE
                  </p>
                  <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#0f172a]">
                    RAHATS STUDIO
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0284c7] shrink-0">
                  <MonitorSmartphone className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {STACK_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-xl bg-[#f8fafc] border border-sky-100/80 p-3.5 flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-white border border-sky-100 flex items-center justify-center text-[#0284c7] shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-[#0f172a]">
                          {item.label}
                        </p>
                        <p className="text-xs text-[#475569] mt-0.5 leading-snug">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                <span>Website Design · Development · Web Apps</span>
                <a
                  href="#contact"
                  className="font-semibold text-[#0284c7] hover:text-[#0369a1]"
                >
                  Discuss a project
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
