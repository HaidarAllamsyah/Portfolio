import { useEffect } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { getProjectBySlug } from '../data/projects';
import { pageTransition } from '../utils/motion';

export function RouteTransitionLayout() {
  const location = useLocation();
  const outlet = useOutlet();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Haidar Allamsyah — 3D Artist / 3D Generalist',
      '/projects': 'Projects — Haidar Allamsyah',
      '/about': 'About — Haidar Allamsyah',
      '/experience': 'Experience — Haidar Allamsyah',
      '/contact': 'Contact — Haidar Allamsyah',
    };
    const projectSlug = location.pathname.startsWith('/projects/')
      ? location.pathname.slice('/projects/'.length)
      : '';
    const project = projectSlug ? getProjectBySlug(projectSlug) : undefined;
    document.title = project
      ? `${project.title} — Haidar Allamsyah`
      : projectSlug
        ? 'Project Not Found — Haidar Allamsyah'
        : titles[location.pathname] ?? 'Page Not Found — Haidar Allamsyah';
  }, [location.pathname]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, [location.pathname, reduceMotion]);

  const anim = pageTransition(reduceMotion);

  return (
    <div className="min-h-screen bg-[#141614] text-[#ECEEE9]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={anim.initial}
          animate={anim.animate}
          exit={anim.exit}
          transition={anim.transition}
        >
          {outlet}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
