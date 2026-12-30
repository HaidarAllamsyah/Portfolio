import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Instagram, Mail } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { siteConfig } from '../config/site';
import { skillCategories } from '../data/skills';

const bioParagraphs = siteConfig.bio.trim().split('\n\n');

export default function AboutPage() {
  return (
    <PageContainer>
      <section className="editorial-container py-14 lg:py-20">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left sticky intro & quiet portrait */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6 pb-10 lg:pb-0">
            <div className="flex items-center gap-4">
              <img
                src="/images/profile/Gemini_Generated_Image_w74yiow74yiow74y-cutout.png"
                alt={siteConfig.name}
                className="h-20 w-20 shrink-0 rounded-full border border-[#2A2F2A] bg-[#1D201D] object-cover object-top"
              />
              <div>
                <h1 className="text-xl font-bold tracking-tight text-[#ECEEE9]">
                  {siteConfig.name}
                </h1>
                <p className="text-sm text-[#94B49F]">{siteConfig.title}</p>
              </div>
            </div>

            <div className="space-y-1 border-t border-[#2A2F2A] pt-5 text-sm">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#929990]">
                Education
              </p>
              <p className="font-medium text-[#ECEEE9]">{siteConfig.education.institution}</p>
              <p className="text-[#929990]">{siteConfig.education.degree}</p>
              <p className="font-mono text-xs text-[#929990]">{siteConfig.education.location}</p>
            </div>

            <div className="flex items-center gap-4 border-t border-[#2A2F2A] pt-5">
              {siteConfig.social.github && (
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-[#929990] hover:text-[#94B49F] transition-colors duration-250"
                >
                  <Github size={19} />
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
                  <Instagram size={19} />
                </a>
              )}
              {siteConfig.email && (
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Email"
                  className="text-[#929990] hover:text-[#94B49F] transition-colors duration-250"
                >
                  <Mail size={19} />
                </a>
              )}
            </div>
          </aside>

          {/* Right editorial bio, interests & skills */}
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#94B49F]">About</p>
              <div className="space-y-4 text-[15px] leading-relaxed text-[#929990]">
                {bioParagraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="space-y-4 border-t border-[#2A2F2A] pt-8">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#94B49F]">
                Areas of Focus
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#ECEEE9]/90">
                {siteConfig.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-md border border-[#2A2F2A] bg-[#1D201D]/50 px-3.5 py-2.5"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills by category */}
            <div className="space-y-6 border-t border-[#2A2F2A] pt-8">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#94B49F]">
                Skills & Tools
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {skillCategories.map((category) => (
                  <div
                    key={category.id}
                    className="rounded-lg border border-[#2A2F2A] p-4 space-y-3"
                  >
                    <h3 className="text-sm font-semibold text-[#ECEEE9]">{category.label}</h3>
                    <ul className="flex flex-wrap gap-1.5">
                      {category.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className="rounded bg-[#94B49F]/10 px-2 py-0.5 font-mono text-xs text-[#94B49F]"
                        >
                          {skill.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#2A2F2A] pt-8 flex flex-wrap gap-6 text-sm">
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 font-medium text-[#ECEEE9] hover:text-[#94B49F] transition-colors duration-250"
              >
                <span>Explore Projects</span>
                <ArrowUpRight size={15} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 font-medium text-[#929990] hover:text-[#94B49F] transition-colors duration-250"
              >
                <span>Get in Touch</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
