import { type ReactNode } from 'react';
import Header from './Header';

interface LayoutProps {
  children: ReactNode;
  showHeader?: boolean;
}

export default function Layout({ children, showHeader = true }: LayoutProps) {
  return (
    <div className="min-h-screen bg-netflix-black">
      {showHeader && <Header />}
      <main className={`${showHeader ? 'pt-20 pb-20 md:pb-8' : ''}`}>
        {children}
      </main>
    </div>
  );
}
