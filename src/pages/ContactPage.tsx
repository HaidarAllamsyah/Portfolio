import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { siteConfig } from '../config/site';

const socialLinks = [
  { label: 'GitHub', href: siteConfig.social.github, icon: Github },
  { label: 'LinkedIn', href: siteConfig.social.linkedin, icon: Linkedin },
  { label: 'Instagram', href: siteConfig.social.instagram, icon: Instagram },
  { label: 'Behance', href: siteConfig.social.behance, icon: ArrowUpRight },
  { label: 'ArtStation', href: siteConfig.social.artstation, icon: ArrowUpRight },
].filter((link) => Boolean(link.href));

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!siteConfig.email) return;
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!siteConfig.email) return;

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <PageContainer>
      <section className="editorial-container py-14 lg:py-20">
        <header className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#94B49F]">Contact</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#ECEEE9]">
            Get in Touch
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#929990]">
            For project collaborations, internships, or inquiries, feel free to send an email or connect below.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct contact card */}
          <div className="lg:col-span-5 rounded-lg border border-[#2A2F2A] bg-[#1D201D]/50 p-6 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#929990]">Email</p>
              {siteConfig.email && (
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#ECEEE9] hover:text-[#94B49F] transition-colors duration-250"
                  >
                    <Mail size={15} className="text-[#94B49F]" />
                    <span>{siteConfig.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded border border-[#2A2F2A] bg-[#141614] px-2.5 py-1 font-mono text-xs text-[#929990] hover:border-[#94B49F]/50 hover:text-[#94B49F] transition-colors duration-250"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={12} className="text-[#94B49F]" /> : <Copy size={12} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              )}
            </div>

            {socialLinks.length > 0 && (
              <div className="border-t border-[#2A2F2A] pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#929990] mb-3">
                  Profiles
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[#2A2F2A] bg-[#141614] px-3 py-2 text-sm text-[#ECEEE9]/85 hover:border-[#94B49F]/50 hover:text-[#94B49F] transition-colors duration-250"
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Mailto form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-lg border border-[#2A2F2A] p-6 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs text-[#929990] mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-md border border-[#2A2F2A] bg-[#1D201D] px-3.5 py-2.5 text-sm text-[#ECEEE9] placeholder:text-[#929990]/60 focus:border-[#94B49F] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs text-[#929990] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-[#2A2F2A] bg-[#1D201D] px-3.5 py-2.5 text-sm text-[#ECEEE9] placeholder:text-[#929990]/60 focus:border-[#94B49F] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs text-[#929990] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or inquiry…"
                className="w-full rounded-md border border-[#2A2F2A] bg-[#1D201D] px-3.5 py-2.5 text-sm text-[#ECEEE9] placeholder:text-[#929990]/60 focus:border-[#94B49F] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md border border-[#94B49F] bg-[#94B49F]/15 px-5 py-2.5 text-sm font-medium text-[#ECEEE9] hover:bg-[#94B49F]/25 hover:text-[#94B49F] transition-colors duration-250"
            >
              <span>Open Email Draft</span>
              <ArrowUpRight size={15} />
            </button>
          </form>
        </div>
      </section>
    </PageContainer>
  );
}
