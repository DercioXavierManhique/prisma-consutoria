'use client';

import { ReactNode, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import PageSequenceNav from './PageSequenceNav';
import Footer from './Footer';

interface SiteShellProps {
  children: ReactNode;
  theme: 'dark' | 'light';
}

export default function SiteShell({ children, theme }: SiteShellProps) {
  const pathname = usePathname();
  const isDark = theme === 'dark';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div
      className={`flex min-h-screen flex-col transition-colors duration-200 ${
        isDark ? 'bg-[#0B1220] text-white' : 'bg-[#F8FAFC] text-[#0B1220]'
      }`}
    >
      <Navbar theme={theme} />
      <main className="relative flex-1 overflow-x-clip">{children}</main>
      <PageSequenceNav theme={theme} />
      <Footer theme={theme} />
    </div>
  );
}