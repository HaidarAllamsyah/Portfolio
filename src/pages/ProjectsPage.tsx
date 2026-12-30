import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Search, X } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { projects } from '../data/projects';
import { resolveImageSrc } from '../utils/media';
import { cn } from '../utils/cn';

const orderedProjects = [...projects].sort(
  (a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999)
);

const allCategories = Array.from(
  new Set(orderedProjects.flatMap((p) => p.categories))
).sort();

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orderedProjects.filter((project) => {
      const matchCategory =
        selectedCategory === 'All' || project.categories.includes(selectedCategory as never);
      const matchQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, query]);

  return (
    <PageContainer>
      <section className="editorial-container py-14 lg:py-20">
        <header className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#94B49F]">Archive</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#ECEEE9]">
            Selected Projects
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#929990]">
            A curated collection of 3D environments, interactive web prototypes, VR/AR experiments, and mobile applications.
          </p>
        </header>

        {/* Search & Category Filter */}
        <div className="mt-8 space-y-4 border-y border-[#2A2F2A] py-5">
          <div className="relative max-w-sm">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#929990]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by title or technology…"
              aria-label="Filter projects"
              className="w-full rounded-md border border-[#2A2F2A] bg-[#1D201D] py-2 pl-9 pr-8 text-sm text-[#ECEEE9] placeholder:text-[#929990] focus:border-[#94B49F] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#929990] hover:text-[#ECEEE9]"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
            {['All', ...allCategories].map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'rounded-md border px-2.5 py-1 font-mono text-xs transition-colors duration-250',
                    active
                      ? 'border-[#94B49F] bg-[#94B49F]/15 text-[#94B49F]'
                      : 'border-[#2A2F2A] bg-transparent text-[#929990] hover:border-[#2A2F2A] hover:bg-[#1D201D] hover:text-[#ECEEE9]'
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project List */}
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-[#929990]">
            No projects matched your current filter.
          </p>
        ) : (
          <ul className="group/list mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((project) => {
              const thumbSrc = resolveImageSrc(project.thumbnail, project.title);
              const githubLink = project.externalLinks?.find((l) => l.type === 'github');
              return (
                <li
                  key={project.id}
                  className="group rounded-lg border border-[#2A2F2A] p-4 transition-all duration-300 hover:bg-[#1D201D] lg:hover:!opacity-100 lg:group-hover/list:opacity-65"
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    className="block aspect-[16/10] overflow-hidden rounded-md border border-[#2A2F2A] bg-[#1D201D]"
                  >
                    <img
                      src={thumbSrc}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="mt-4 flex items-start justify-between gap-2">
                    <h2 className="text-base font-medium text-[#ECEEE9]">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-baseline gap-1 group-hover:text-[#94B49F] transition-colors duration-250"
                      >
                        <span>{project.title}</span>
                        <ArrowUpRight size={14} className="shrink-0 translate-y-0.5" />
                      </Link>
                    </h2>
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

                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded bg-[#94B49F]/10 px-2 py-0.5 font-mono text-[11px] text-[#94B49F]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </PageContainer>
  );
}
