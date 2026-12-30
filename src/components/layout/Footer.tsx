import { Link } from 'react-router-dom';
import { Github, Instagram, Mail } from 'lucide-react';
import { siteConfig } from '../../config/site';

const socialLinks = [
  { label: 'GitHub', href: siteConfig.social.github, icon: Github },
  { label: 'Instagram', href: siteConfig.social.instagram, icon: Instagram },
  { label: 'Email', href: siteConfig.email ? `mailto:${siteConfig.email}` : '', icon: Mail },
].filter(({ href }) => Boolean(href));

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#2A2F2A] bg-[#141614]" role="contentinfo">
      <div className="editorial-container flex flex-col sm:flex-row items-center justify-between gap-4 py-8 text-xs text-[#929990]">
        <p>
          © {currentYear}{' '}
          <Link to="/" className="text-[#ECEEE9] hover:text-[#94B49F] transition-colors duration-250">
            {siteConfig.name}
          </Link>
        </p>

        <div className="flex items-center gap-4">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={label}
              className="text-[#929990] hover:text-[#94B49F] transition-colors duration-250"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
