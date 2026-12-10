import { CONTACT_CONFIG, NAV_LINKS, STUDIO_INFO } from '../data/studioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      label: 'Email',
      href: CONTACT_CONFIG.email ? `mailto:${CONTACT_CONFIG.email}` : '',
    },
    { label: 'LinkedIn', href: CONTACT_CONFIG.linkedin },
    { label: 'GitHub', href: CONTACT_CONFIG.github },
    { label: 'Facebook', href: CONTACT_CONFIG.facebook },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="bg-[#f8fafc] border-t border-sky-100/80 py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200/80">
          <div>
            <p className="font-display text-base font-bold tracking-[0.04em] text-[#0f172a]">
              {STUDIO_INFO.brandName}
            </p>
            <p className="mt-1 text-sm text-[#475569]">
              {STUDIO_INFO.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-sm text-[#475569] hover:text-[#0f172a] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#64748b]">
          <p>&copy; {currentYear} Rahats Studio. All rights reserved.</p>

          {socialLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.label === 'Email' ? undefined : '_blank'}
                  rel={
                    social.label === 'Email' ? undefined : 'noopener noreferrer'
                  }
                  className="text-[#475569] hover:text-[#0284c7] transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
