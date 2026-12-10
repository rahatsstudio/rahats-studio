import {
  Database,
  Globe,
  LayoutDashboard,
  LayoutTemplate,
  RefreshCw,
  ShoppingBag,
  Smartphone,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/studioData';

const ICON_MAP: Record<ServiceItem['iconName'], LucideIcon> = {
  Globe,
  LayoutTemplate,
  ShoppingBag,
  Database,
  LayoutDashboard,
  RefreshCw,
  Wrench,
  Smartphone,
};

export function Services() {
  return (
    <section
      id="services"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-sky-100/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#0284c7] mb-2">
            SERVICES
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0f172a] text-balance">
            Web Design &amp; Development Services
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Focused web engineering and interface design tailored to help
            businesses launch, refine, and maintain dependable digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <article
                key={service.id}
                className="studio-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0284c7] mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base sm:text-[17px] font-semibold text-[#0f172a] leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
