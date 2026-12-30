import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { cn } from '../../utils/cn';

export function Navbar() {
  const location = useLocation();
  const [menuOpenForPath, setMenuOpenForPath] = useState<string | null>(null);
  const menuOpen = menuOpenForPath === location.pathname;

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className="sticky top-0 z-40 border-b border-[#2A2F2A] bg-[#141614]/95 backdrop-blur-sm"
      role="banner"
    >
      <div className="editorial-container flex h-16 items-center justify-between">
        <Link
          to="/"
          className="text-sm font-semibold tracking-tight text-[#ECEEE9] transition-colors duration-250 hover:text-[#94B49F]"
          aria-label={`${siteConfig.name} — Home`}
        >
          {siteConfig.name}
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
          {siteConfig.navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === '/'}
              className={({ isActive }) =>
                cn(
                  'relative py-1 text-sm transition-colors duration-250',
                  isActive
                    ? 'text-[#ECEEE9] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#94B49F]'
                    : 'text-[#929990] hover:text-[#ECEEE9]'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-[#929990] hover:text-[#ECEEE9] hover:bg-[#1D201D] transition-colors duration-250"
          onClick={() => setMenuOpenForPath(menuOpen ? null : location.pathname)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[#2A2F2A] bg-[#141614] px-6 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === '/'}
                onClick={() => setMenuOpenForPath(null)}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-3 py-2.5 text-sm transition-colors duration-250',
                    isActive
                      ? 'bg-[#1D201D] text-[#94B49F] font-medium'
                      : 'text-[#929990] hover:bg-[#1D201D] hover:text-[#ECEEE9]'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
