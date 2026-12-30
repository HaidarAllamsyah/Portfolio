import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';

export default function NotFoundPage() {
  return (
    <PageContainer>
      <section className="editorial-container flex min-h-[70vh] items-center justify-center py-20">
        <div className="max-w-md text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#94B49F]">404</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#ECEEE9]">
            Page not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#929990]">
            The page you are looking for does not exist or has been moved.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-md border border-[#94B49F] bg-[#94B49F]/15 px-4 py-2 text-sm font-medium text-[#ECEEE9] hover:bg-[#94B49F]/25 transition-colors duration-250"
            >
              <Home size={15} />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-md border border-[#2A2F2A] px-4 py-2 text-sm text-[#929990] hover:bg-[#1D201D] hover:text-[#ECEEE9] transition-colors duration-250"
            >
              <ArrowLeft size={15} />
              <span>View Projects</span>
            </Link>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
