import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Play,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { getAdjacentProjects, getProjectBySlug } from '../data/projects';
import type { ProjectLink, ProjectMedia } from '../types/project';
import { resolveImageSrc } from '../utils/media';

function getLinkIcon(type: ProjectLink['type']) {
  switch (type) {
    case 'github':
      return <Github size={15} />;
    case 'demo':
      return <Globe size={15} />;
    case 'video':
      return <Play size={15} />;
    case 'article':
      return <FileText size={15} />;
    default:
      return <ExternalLink size={15} />;
  }
}

function getInstagramEmbedUrl(url: string): string | null {
  const match = url.match(/instagram\.com\/(p|reel)\/([^/?#]+)/i);
  return match ? `https://www.instagram.com/${match[1]}/${match[2]}/embed` : null;
}

function GalleryItem({ item, fallbackTitle }: { item: ProjectMedia; fallbackTitle: string }) {
  if (item.type === 'video') {
    return (
      <figure className="space-y-2.5">
        <div className="aspect-video w-full overflow-hidden rounded-lg border border-[#2A2F2A] bg-[#1D201D]">
          <video
            src={item.src}
            poster={item.poster}
            controls
            playsInline
            preload="metadata"
            className="h-full w-full object-contain bg-black"
          />
        </div>
        {item.caption && (
          <figcaption className="font-mono text-xs text-[#929990]">{item.caption}</figcaption>
        )}
      </figure>
    );
  }

  if (item.type === 'embed') {
    const igEmbed = getInstagramEmbedUrl(item.src);
    if (igEmbed) {
      return (
        <figure className="space-y-2.5">
          <div className="overflow-hidden rounded-lg border border-[#2A2F2A] bg-[#1D201D]">
            <iframe
              src={igEmbed}
              title={item.alt ?? fallbackTitle}
              loading="lazy"
              className="h-[520px] w-full border-0 bg-[#1D201D]"
              allowFullScreen
            />
          </div>
          <div className="flex items-center justify-between gap-2">
            {item.caption && (
              <figcaption className="font-mono text-xs text-[#929990]">{item.caption}</figcaption>
            )}
            <a
              href={item.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-[#94B49F] hover:underline"
            >
              <span>Open Instagram</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </figure>
      );
    }

    return (
      <figure className="space-y-2.5">
        <div className="aspect-video w-full overflow-hidden rounded-lg border border-[#2A2F2A] bg-[#1D201D]">
          <iframe
            src={item.src}
            title={item.alt ?? fallbackTitle}
            loading="lazy"
            className="h-full w-full border-0"
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        </div>
        {item.caption && (
          <figcaption className="font-mono text-xs text-[#929990]">{item.caption}</figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className="space-y-2.5">
      <div className="overflow-hidden rounded-lg border border-[#2A2F2A] bg-[#1D201D]">
        <img
          src={resolveImageSrc(item.src, fallbackTitle)}
          alt={item.alt ?? fallbackTitle}
          loading="lazy"
          className="w-full h-auto object-cover"
        />
      </div>
      {item.caption && (
        <figcaption className="font-mono text-xs text-[#929990]">{item.caption}</figcaption>
      )}
    </figure>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return (
      <PageContainer>
        <div className="editorial-container py-24 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[#94B49F]">404</p>
          <h1 className="mt-3 text-2xl font-semibold text-[#ECEEE9]">Project not found</h1>
          <p className="mt-2 text-sm text-[#929990]">
            The project you requested does not exist or has been moved.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-md border border-[#2A2F2A] bg-[#1D201D] px-4 py-2 text-sm text-[#ECEEE9] hover:border-[#94B49F]/50 hover:text-[#94B49F] transition-colors duration-250"
          >
            <ArrowLeft size={15} />
            <span>Back to Projects</span>
          </Link>
        </div>
      </PageContainer>
    );
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  const heroSrc = resolveImageSrc(project.heroImage ?? project.thumbnail, project.title);

  return (
    <PageContainer>
      <article className="editorial-container py-12 lg:py-20">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          {/* ── Sticky Left Metadata Sidebar ── */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6 pb-10 lg:pb-0">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#929990] hover:text-[#94B49F] transition-colors duration-250"
            >
              <ArrowLeft size={14} />
              <span>Back to overview</span>
            </Link>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#ECEEE9]">
                {project.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#929990]">
                {project.shortDescription}
              </p>
            </div>

            <dl className="space-y-4 border-t border-[#2A2F2A] pt-5 text-sm">
              {project.role && (
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#929990]">
                    Role
                  </dt>
                  <dd className="mt-1 text-[#ECEEE9]">{project.role}</dd>
                </div>
              )}

              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#929990]">
                  Categories
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {project.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded border border-[#2A2F2A] bg-[#1D201D] px-2 py-0.5 font-mono text-[11px] text-[#ECEEE9]/85"
                    >
                      {cat}
                    </span>
                  ))}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#929990]">
                  Technologies
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[#94B49F]/10 px-2 py-0.5 font-mono text-[11px] text-[#94B49F]"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            {project.externalLinks && project.externalLinks.length > 0 && (
              <div className="flex flex-col gap-2.5 border-t border-[#2A2F2A] pt-5">
                {project.externalLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#94B49F]/40 bg-[#1D201D] px-4 py-2.5 text-sm font-medium text-[#ECEEE9] hover:border-[#94B49F] hover:text-[#94B49F] transition-colors duration-250"
                  >
                    {getLinkIcon(link.type)}
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            )}
          </aside>

          {/* ── Right Editorial Story & Gallery ── */}
          <div className="lg:col-span-8 space-y-10">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#2A2F2A] bg-[#1D201D]">
              <img
                src={heroSrc}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            </div>

            {project.overview && (
              <section className="space-y-2.5">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#94B49F]">
                  Overview
                </h2>
                <p className="text-[15px] leading-relaxed text-[#ECEEE9]/90">{project.overview}</p>
              </section>
            )}

            {project.contributions && project.contributions.length > 0 && (
              <section className="space-y-3 border-t border-[#2A2F2A] pt-8">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#94B49F]">
                  Key Contributions
                </h2>
                <ul className="space-y-2 text-sm leading-relaxed text-[#929990]">
                  {project.contributions.map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#94B49F]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.detailSections && project.detailSections.length > 0 && (
              <div className="space-y-6 border-t border-[#2A2F2A] pt-8">
                {project.detailSections.map((sec, idx) => (
                  <section key={idx} className="space-y-2">
                    <h2 className="text-base font-semibold text-[#ECEEE9]">{sec.heading}</h2>
                    <p className="text-sm leading-relaxed text-[#929990]">{sec.body}</p>
                  </section>
                ))}
              </div>
            )}

            {project.gallery && project.gallery.length > 0 && (
              <section className="space-y-6 border-t border-[#2A2F2A] pt-8">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#94B49F]">
                  Gallery & Media
                </h2>
                <div className="space-y-8">
                  {project.gallery.map((item, idx) => (
                    <GalleryItem key={`${item.src}-${idx}`} item={item} fallbackTitle={project.title} />
                  ))}
                </div>
              </section>
            )}

            {/* Prev / Next Navigation */}
            <nav
              aria-label="Adjacent projects"
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#2A2F2A] pt-8"
            >
              {prev ? (
                <Link
                  to={`/projects/${prev.slug}`}
                  className="group rounded-lg border border-[#2A2F2A] p-4 hover:bg-[#1D201D] transition-colors duration-250"
                >
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#929990]">
                    <ArrowLeft size={12} /> Previous
                  </span>
                  <p className="mt-1 text-sm font-medium text-[#ECEEE9] group-hover:text-[#94B49F] transition-colors duration-250">
                    {prev.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}

              {next && (
                <Link
                  to={`/projects/${next.slug}`}
                  className="group rounded-lg border border-[#2A2F2A] p-4 text-right hover:bg-[#1D201D] transition-colors duration-250"
                >
                  <span className="inline-flex items-center justify-end gap-1 font-mono text-[11px] uppercase tracking-wider text-[#929990]">
                    Next <ArrowRight size={12} />
                  </span>
                  <p className="mt-1 text-sm font-medium text-[#ECEEE9] group-hover:text-[#94B49F] transition-colors duration-250">
                    {next.title}
                  </p>
                </Link>
              )}
            </nav>
          </div>
        </div>
      </article>
    </PageContainer>
  );
}
