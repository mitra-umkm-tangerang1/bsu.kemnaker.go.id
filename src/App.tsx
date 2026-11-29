import {useState} from 'react';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ProgramOverview} from './components/ProgramOverview';
import {EligibilitySection} from './components/EligibilitySection';
import {OfficialStepsSection} from './components/OfficialStepsSection';
import {FaqSection} from './components/FaqSection';
import {InfoCalloutSection} from './components/InfoCalloutSection';
import {Footer} from './components/Footer';
import {CekNikModal} from './components/CekNikModal';
import {PermenakerModal} from './components/PermenakerModal';

export default function App() {
  const [cekNikOpen, setCekNikOpen] = useState(false);
  const [permenakerOpen, setPermenakerOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2B3440]">
      <Header onOpenCekNik={() => setCekNikOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <ProgramOverview />
        <EligibilitySection onOpenPermenaker={() => setPermenakerOpen(true)} />
        <OfficialStepsSection
          onOpenCekNik={() => setCekNikOpen(true)}
          onOpenPermenaker={() => setPermenakerOpen(true)}
        />
        <FaqSection />
        <InfoCalloutSection />
      </main>

      <Footer />

      <CekNikModal isOpen={cekNikOpen} onClose={() => setCekNikOpen(false)} />
      <PermenakerModal
        isOpen={permenakerOpen}
        onClose={() => setPermenakerOpen(false)}
      />
    </div>
  );
}
