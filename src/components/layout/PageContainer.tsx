import type { CSSProperties, ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface PageContainerProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Wraps secondary routes with a quiet top bar and minimal footer.
 */
export function PageContainer({ children, className, style }: PageContainerProps) {
  return (
    <div
      className={`flex min-h-screen min-h-[100svh] flex-col bg-[#141614] text-[#ECEEE9] ${className ?? ''}`}
      style={style}
    >
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
