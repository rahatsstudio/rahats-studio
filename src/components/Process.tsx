import { PROCESS_STEPS } from '../data/studioData';

export function Process() {
  return (
    <section
      id="process"
      className="bg-[#f8fafc] py-16 sm:py-20 lg:py-24 border-b border-sky-100/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#0284c7] mb-2">
            WORK PROCESS
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0f172a] text-balance">
            Structured Five-Step Delivery
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Every project follows a clear sequence from initial requirements to
            verified launch.
          </p>
        </div>

        <div className="relative">
          {/* Subtle connecting line across desktop steps */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[2.15rem] left-10 right-10 h-px bg-sky-200/80"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative">
            {PROCESS_STEPS.map((step) => (
              <article
                key={step.number}
                className="studio-card rounded-2xl p-6 flex flex-col justify-between relative"
              >
                <div>
                  <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-sky-50 border border-sky-100 font-mono-tabular text-xs font-semibold text-[#0284c7]">
                    {step.number}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0f172a]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
