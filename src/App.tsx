import { useState } from 'react';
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
import { INSTRUCTORS, MENTORS, REGISTRATION_URL } from './data/programData';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleRegisterClick = () => {
    if (REGISTRATION_URL) {
      window.location.href = REGISTRATION_URL;
      return;
    }
    setModalOpen(true);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#FFFBE7] text-[#253E28] font-fa-body">
      <Navbar onRegisterClick={handleRegisterClick} />

      <main>
        <HeroSection onRegisterClick={handleRegisterClick} />

        <ProgramFactsAndAbout />

        <RoadmapSection />

        <OrganizersSection />

        <OutcomesSection />

        <PeopleStickySection
          id="instructors"
          sectionTitle="مدرسان"
          sectionKicker="یادگیری و دانش"
          profiles={INSTRUCTORS}
          variant="instructor"
        />

        <PeopleStickySection
          id="mentors"
          sectionTitle="منتورها"
          sectionKicker="تجربه حرفه‌ای و ارتباط با اکوسیستم"
          profiles={MENTORS}
          variant="mentor"
        />

        <CommitmentsAndApply />

        <FaqAndFooter onRegisterClick={handleRegisterClick} />
      </main>

      <RegistrationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
