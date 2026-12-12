import { useState } from 'react';
import type { ServiceCategoryId } from '../utils/serviceFilter';
import { Navbar } from '../sections/Navbar';
import { Hero } from '../sections/Hero';
import { TrustStrip } from '../sections/TrustStrip';
import { TechnologyMarquee } from '../sections/TechnologyMarquee';
import { Achievements } from '../sections/Achievements';
import { Services } from '../sections/Services';
import { Solutions } from '../sections/Solutions';
import { Portfolio } from '../sections/Portfolio';
import { TestimonialsMarquee } from '../sections/TestimonialsMarquee';
import { Industries } from '../sections/Industries';
import { Process } from '../sections/Process';
import { Faq } from '../sections/Faq';
import { Contact } from '../sections/Contact';
import { PartnersAndPress } from '../sections/PartnersAndPress';
import { Footer } from '../sections/Footer';
import { GenZEnquiryPopup } from '../components/GenZEnquiryPopup';

const LABEL_TO_CATEGORY: Record<string, ServiceCategoryId> = {
  'AI & Automation': 'ai-automation',
  Engineering: 'engineering',
  'Growth & Marketing': 'growth-marketing',
  'Planning & Operations': 'planning-operations',
  'Advisory & Assurance': 'advisory-assurance',
};

export function Home() {
  const [activeServiceCategory, setActiveServiceCategory] = useState<ServiceCategoryId>('all');
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [isContactFocused, setIsContactFocused] = useState(false);

  const handleNavbarCategorySelect = (label: string) => {
    const mapped = LABEL_TO_CATEGORY[label];
    if (mapped) {
      setActiveServiceCategory(mapped);
    }
  };

  const handleEnquireService = (serviceName: string) => {
    setPreselectedService(serviceName);
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#090A0D]">
      <Navbar onSelectServiceCategory={handleNavbarCategorySelect} />

      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <TechnologyMarquee />
        <Achievements />
        <Services
          activeCategory={activeServiceCategory}
          onCategoryChange={setActiveServiceCategory}
          onSelectServiceForEnquiry={handleEnquireService}
        />
        <Solutions onEnquireService={handleEnquireService} />
        <Portfolio />
        <TestimonialsMarquee />
        <Industries onEnquireService={handleEnquireService} />
        <Process />
        <Faq />
        <div
          onFocusCapture={() => setIsContactFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsContactFocused(false);
            }
          }}
        >
          <Contact preselectedService={preselectedService} />
        </div>
        <PartnersAndPress />
      </main>

      <Footer />

      <GenZEnquiryPopup
        isInteractingWithContact={isContactFocused}
        preselectedService={preselectedService}
      />
    </div>
  );
}
