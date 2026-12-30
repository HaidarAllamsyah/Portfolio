import { lazy, Suspense, type ReactNode } from 'react';

export const HomePage = lazy(() => import('../../pages/HomePage'));
export const ProjectsPage = lazy(() => import('../../pages/ProjectsPage'));
export const ProjectDetailPage = lazy(() => import('../../pages/ProjectDetailPage'));
export const AboutPage = lazy(() => import('../../pages/AboutPage'));
export const ExperiencePage = lazy(() => import('../../pages/ExperiencePage'));
export const ContactPage = lazy(() => import('../../pages/ContactPage'));
export const NotFoundPage = lazy(() => import('../../pages/NotFoundPage'));

export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-[#a8ff3e]/20 border-t-[#a8ff3e] rounded-full animate-spin" />
        <span className="text-white/30 text-sm">Loading…</span>
      </div>
    </div>
  );
}

export function LazyPage({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}
