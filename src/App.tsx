import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProgramFactsAndAbout } from './components/ProgramFactsAndAbout';
import { OrganizersSection } from './components/OrganizersSection';
import { RoadmapSection } from './components/RoadmapSection';
import { OutcomesSection } from './components/OutcomesSection';
import { PeopleStickySection } from './components/PeopleStickySection';
import { CommitmentsAndApply } from './components/CommitmentsAndApply';
import { FaqAndFooter } from './components/FaqAndFooter';
import { RegistrationModal } from './components/RegistrationModal';
import { COMPANIONS, REGISTRATION_URL } from './data/programData';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  // Smoothly scroll to hash target when arriving from standalone pages (e.g. ./#about-event)
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash.length <= 1) return;
    const targetId = hash.slice(1);
    const rafId = requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleRegisterClick = () => {
    if (REGISTRATION_URL) {
      window.location.href = REGISTRATION_URL;
      return;
    }
    setModalOpen(true);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#FFFBE7] text-[#253E28] font-fa-body">
      <Navbar currentPage="home" onRegisterClick={handleRegisterClick} />

      <main>
        <HeroSection onRegisterClick={handleRegisterClick} />

        <ProgramFactsAndAbout />

        <RoadmapSection />

        <OrganizersSection />

        <OutcomesSection />

        <PeopleStickySection
          id="companions"
          sectionTitle="همراهان"
          sectionKicker="مدرسان و منتورهای برنامه"
          profiles={COMPANIONS}
        />

        <CommitmentsAndApply />

        <FaqAndFooter onRegisterClick={handleRegisterClick} />
      </main>

      <RegistrationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
