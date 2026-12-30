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
    <div className="min-h-screen flex items-center justify-center bg-[#141614]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-6 h-6 border border-[#2A2F2A] border-t-[#94B49F] rounded-full animate-spin" />
        <span className="font-mono text-xs tracking-wider text-[#929990]">Loading…</span>
      </div>
    </div>
  );
}

export function LazyPage({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}
