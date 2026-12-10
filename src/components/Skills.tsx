import {
  Braces,
  Code2,
  Database,
  Layers,
  MonitorSmartphone,
  Palette,
  Server,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { SKILLS, type SkillItem } from '../data/studioData';

const SKILL_ICONS: Record<SkillItem['iconName'], LucideIcon> = {
  Code2,
  Palette,
  Braces,
  Server,
  Database,
  MonitorSmartphone,
  Layers,
  Sparkles,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-sky-100/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#0284c7] mb-2">
            SKILLS &amp; STACK
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0f172a] text-balance">
            Core Technologies &amp; Capabilities
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            A practical full-stack toolkit combining semantic frontend code,
            PHP &amp; MySQL backends, responsive UI/UX, and AI-assisted
            workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SKILLS.map((skill) => {
            const Icon = SKILL_ICONS[skill.iconName];
            return (
              <div
                key={skill.id}
                className="studio-card rounded-2xl p-5 sm:p-6 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0284c7] shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#0f172a]">
                    {skill.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                    {skill.focus}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
