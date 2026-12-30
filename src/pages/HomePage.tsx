import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Github, Instagram, Mail } from 'lucide-react';
import { siteConfig } from '../config/site';
import { experiences } from '../data/experience';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';
import { resolveImageSrc } from '../utils/media';
import { cn } from '../utils/cn';

type SectionId = 'about' | 'experience' | 'projects';

const NAV_SECTIONS: { id: SectionId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
];

const bioParagraphs = siteConfig.bio.trim().split('\n\n');
const currentYear = new Date().getFullYear();
const orderedProjects = [...projects].sort(
  (a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999)
);
const keySkills = skillCategories.flatMap((cat) => cat.skills).slice(0, 12);

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const ids: SectionId[] = ['about', 'experience', 'projects'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (id: SectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  const handleCopyEmail = async () => {
    if (!siteConfig.email) return;
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#141614] text-[#ECEEE9]">
      <div className="editorial-container lg:flex lg:justify-between lg:gap-12">
        {/* ── Left Sticky Column ── */}
        <header className="pt-14 pb-8 lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[42%] lg:flex-col lg:justify-between lg:py-24">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#ECEEE9]">
              <Link to="/" className="hover:text-[#94B49F] transition-colors duration-250">
                {siteConfig.name}
              </Link>
            </h1>
            <h2 className="mt-2.5 text-base sm:text-lg font-medium tracking-tight text-[#ECEEE9]/90">
              {siteConfig.title}
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#929990]">
              {siteConfig.tagline}
            </p>

            {/* Desktop Vertical Scroll-Spy Navigation */}
            <nav className="hidden lg:block mt-14" aria-label="In-page sections">
              <ul className="w-max space-y-1">
                {NAV_SECTIONS.map(({ id, label }) => {
                  const isActive = activeSection === id;
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => handleScrollTo(id)}
                        className="group flex items-center py-2.5 text-left"
                        aria-current={isActive ? 'location' : undefined}
                      >
                        <span
                          className={cn(
                            'mr-4 h-px transition-all duration-300',
                            isActive
                              ? 'w-16 bg-[#94B49F]'
                              : 'w-8 bg-[#2A2F2A] group-hover:w-14 group-hover:bg-[#94B49F]/70'
                          )}
                          aria-hidden="true"
                        />
                        <span
                          className={cn(
                            'font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-250',
                            isActive
                              ? 'text-[#ECEEE9] font-medium'
                              : 'text-[#929990] group-hover:text-[#ECEEE9]'
                          )}
                        >
                          {label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Social Links & Quick Contact */}
          <div className="mt-8 lg:mt-0 flex flex-wrap items-center gap-5">
            {siteConfig.social.github && (
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-[#929990] hover:text-[#94B49F] transition-colors duration-250"
              >
                <Github size={20} />
              </a>
            )}
            {siteConfig.social.instagram && (
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[#929990] hover:text-[#94B49F] transition-colors duration-250"
              >
                <Instagram size={20} />
              </a>
            )}
            {siteConfig.email && (
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="text-[#929990] hover:text-[#94B49F] transition-colors duration-250"
              >
                <Mail size={20} />
              </a>
            )}
            {siteConfig.email && (
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#929990] hover:text-[#94B49F] transition-colors duration-250"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check size={14} className="text-[#94B49F]" /> : <Copy size={14} />}
                <span>{copiedEmail ? 'Email copied' : 'Copy email'}</span>
              </button>
            )}
          </div>
        </header>

        {/* ── Right Scrollable Column ── */}
        <main id="content" className="pb-20 lg:w-[56%] lg:py-24">
          {/* 1. ABOUT */}
          <section id="about" aria-label="About me" className="scroll-mt-24 mb-20 lg:mb-28">
            <div className="sticky top-0 z-20 -mx-6 mb-5 bg-[#141614]/95 px-6 py-4 backdrop-blur-sm md:-mx-12 md:px-12 lg:sr-only">
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#ECEEE9]">
                About
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-[#929990]">
              {bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Calm portrait & education note */}
            <div className="mt-7 flex items-center gap-4 border-y border-[#2A2F2A] py-5">
              <img
                src="/images/profile/Gemini_Generated_Image_w74yiow74yiow74y-cutout.png"
                alt={siteConfig.name}
                className="h-14 w-14 shrink-0 rounded-full border border-[#2A2F2A] bg-[#1D201D] object-cover object-top"
                loading="lazy"
              />
              <div className="min-w-0 text-sm">
                <p className="font-medium text-[#ECEEE9]">{siteConfig.education.institution}</p>
                <p className="text-xs text-[#929990]">
                  {siteConfig.education.degree} · {siteConfig.education.location}
                </p>
              </div>
            </div>

            {/* Key skills */}
            <div className="mt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#929990] mb-3">
                Core Tools & Stack
              </p>
              <ul className="flex flex-wrap gap-2" aria-label="Core skills">
                {keySkills.map((skill) => (
                  <li
                    key={skill.name}
                    className="rounded-md border border-[#2A2F2A] bg-[#1D201D]/60 px-2.5 py-1 font-mono text-xs text-[#ECEEE9]/85"
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <Link
                to="/about"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#ECEEE9] hover:text-[#94B49F] transition-colors duration-250"
              >
                <span>More about my background & full skills</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </section>

          {/* 2. EXPERIENCE */}
          <section id="experience" aria-label="Experience" className="scroll-mt-24 mb-20 lg:mb-28">
            <div className="sticky top-0 z-20 -mx-6 mb-5 bg-[#141614]/95 px-6 py-4 backdrop-blur-sm md:-mx-12 md:px-12 lg:sr-only">
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#ECEEE9]">
                Experience
              </h2>
            </div>

            <ol className="group/list space-y-2">
              {experiences.map((exp) => {
                const dateRange = exp.endDate
                  ? `${exp.startDate} — ${exp.endDate}`
                  : exp.startDate;
                return (
                  <li
                    key={exp.id}
                    className="group relative rounded-lg p-4 -mx-4 transition-all duration-300 hover:bg-[#1D201D] lg:hover:!opacity-100 lg:group-hover/list:opacity-55"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-8 gap-2 sm:gap-5">
                      <header className="sm:col-span-2 pt-0.5 font-mono text-xs uppercase tracking-wide text-[#929990]">
                        {dateRange}
                      </header>
                      <div className="sm:col-span-6">
                        <h3 className="text-[15px] font-medium leading-snug text-[#ECEEE9] group-hover:text-[#94B49F] transition-colors duration-250">
                          {exp.position}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-[#929990]">
                          {exp.organization}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#929990]">
                          {exp.description}
                        </p>
                        {exp.tags && exp.tags.length > 0 && (
                          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Highlights">
                            {exp.tags.map((tag) => (
                              <li
                                key={tag}
                                className="rounded px-2 py-0.5 font-mono text-[11px] bg-[#94B49F]/10 text-[#94B49F]"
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

            <div className="mt-6">
              <Link
                to="/experience"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#ECEEE9] hover:text-[#94B49F] transition-colors duration-250"
              >
                <span>View full experience timeline</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </section>

          {/* 3. PROJECTS */}
          <section id="projects" aria-label="Selected projects" className="scroll-mt-24 mb-20">
            <div className="sticky top-0 z-20 -mx-6 mb-5 bg-[#141614]/95 px-6 py-4 backdrop-blur-sm md:-mx-12 md:px-12 lg:sr-only">
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#ECEEE9]">
                Projects
              </h2>
            </div>

            <ul className="group/list space-y-2">
              {orderedProjects.map((project) => {
                const thumbSrc = resolveImageSrc(project.thumbnail, project.title);
                const githubLink = project.externalLinks?.find((l) => l.type === 'github');
                return (
                  <li
                    key={project.id}
                    className="group relative rounded-lg p-4 -mx-4 transition-all duration-300 hover:bg-[#1D201D] lg:hover:!opacity-100 lg:group-hover/list:opacity-55"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-8 gap-4 sm:gap-5 items-start">
                      {/* Uniform 16:10 thumbnail — raw artwork, no layered boxes */}
                      <Link
                        to={`/projects/${project.slug}`}
                        className="sm:col-span-3 block overflow-hidden rounded-md border border-[#2A2F2A] bg-[#1D201D] aspect-[16/10]"
                        tabIndex={-1}
                        aria-hidden="true"
                      >
                        <img
                          src={thumbSrc}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </Link>

                      {/* Project info */}
                      <div className="sm:col-span-5">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[15px] font-medium leading-snug">
                            <Link
                              to={`/projects/${project.slug}`}
                              className="inline-flex items-baseline gap-1 text-[#ECEEE9] group-hover:text-[#94B49F] transition-colors duration-250"
                            >
                              <span>{project.title}</span>
                              <ArrowUpRight
                                size={14}
                                className="shrink-0 translate-y-0.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              />
                            </Link>
                          </h3>
                          {githubLink && (
                            <a
                              href={githubLink.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} on GitHub`}
                              className="shrink-0 p-1 text-[#929990] hover:text-[#94B49F] transition-colors duration-250"
                            >
                              <Github size={15} />
                            </a>
                          )}
                        </div>

                        <p className="mt-2 text-sm leading-relaxed text-[#929990]">
                          {project.shortDescription}
                        </p>

                        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies used">
                          {project.technologies.map((tech) => (
                            <li
                              key={tech}
                              className="rounded px-2 py-0.5 font-mono text-[11px] bg-[#94B49F]/10 text-[#94B49F]"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#ECEEE9] hover:text-[#94B49F] transition-colors duration-250"
              >
                <span>Browse filterable project archive</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </section>

          {/* Quiet Mini Footer */}
          <footer className="border-t border-[#2A2F2A] pt-8 text-xs text-[#929990] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p>
              © {currentYear} {siteConfig.name}
            </p>
            <div className="flex items-center gap-5">
              <Link to="/about" className="hover:text-[#94B49F] transition-colors duration-250">
                About
              </Link>
              <Link to="/projects" className="hover:text-[#94B49F] transition-colors duration-250">
                Projects
              </Link>
              <Link to="/contact" className="hover:text-[#94B49F] transition-colors duration-250">
                Contact
              </Link>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
