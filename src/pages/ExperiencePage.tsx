import { PageContainer } from '../components/layout/PageContainer';
import { experiences } from '../data/experience';

export default function ExperiencePage() {
  return (
    <PageContainer>
      <section className="editorial-container py-14 lg:py-20">
        <header className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#94B49F]">Timeline</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#ECEEE9]">
            Experience
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#929990]">
            Leadership roles, campus organizations, and field production work.
          </p>
        </header>

        <ol className="group/list mt-12 space-y-4 border-t border-[#2A2F2A] pt-8">
          {experiences.map((exp) => {
            const dateRange = exp.endDate
              ? `${exp.startDate} — ${exp.endDate}`
              : exp.startDate;
            return (
              <li
                key={exp.id}
                className="rounded-lg border border-transparent p-5 -mx-5 transition-all duration-300 hover:border-[#2A2F2A] hover:bg-[#1D201D] lg:hover:!opacity-100 lg:group-hover/list:opacity-60"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8">
                  <div className="md:col-span-3 font-mono text-xs uppercase tracking-wider text-[#929990] pt-1">
                    {dateRange}
                  </div>
                  <div className="md:col-span-9 space-y-3">
                    <div>
                      <h2 className="text-base font-semibold text-[#ECEEE9]">{exp.position}</h2>
                      <p className="text-sm text-[#94B49F]">{exp.organization}</p>
                    </div>
                    <p className="text-sm leading-relaxed text-[#929990]">{exp.description}</p>

                    {exp.responsibilities && exp.responsibilities.length > 0 && (
                      <ul className="space-y-1.5 text-sm text-[#ECEEE9]/80">
                        {exp.responsibilities.map((item, idx) => (
                          <li key={idx} className="flex gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#94B49F]/70" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {exp.tags && exp.tags.length > 0 && (
                      <ul className="flex flex-wrap gap-1.5 pt-1">
                        {exp.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded bg-[#94B49F]/10 px-2 py-0.5 font-mono text-[11px] text-[#94B49F]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </PageContainer>
  );
}
