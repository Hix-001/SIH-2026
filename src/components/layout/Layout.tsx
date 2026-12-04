import React, { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import EmergencyBanner from '../common/EmergencyBanner';
import LegalTicker from '../common/LegalTicker';
import FloatingDock from '../common/FloatingDock';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f5] text-[#141413] relative pb-20 sm:pb-24">
      <EmergencyBanner />
      <Navbar />
      <LegalTicker />
      <main className="flex-1 w-full">
        {children}
      </main>
      <Footer />
      <FloatingDock />
    </div>
  );
};
export default Layout;
