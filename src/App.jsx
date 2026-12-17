import { useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CoursesSection } from './components/CoursesSection';
import { DemoTopBar } from './components/DemoTopBar';
import { FacultySection } from './components/FacultySection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { Navbar } from './components/Navbar';
import { ResultsSection } from './components/ResultsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { instituteConfig } from './config/instituteConfig';
import { useScrollSpy } from './hooks/useScrollSpy';

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [enquiryFocusTrigger, setEnquiryFocusTrigger] = useState(0);

  const sectionIds = useMemo(
    () => instituteConfig.navigation.map((item) => item.id),
    []
  );

  const activeSection = useScrollSpy(sectionIds, 130);

  const handleSelectCourseForEnquiry = (courseTitle) => {
    setSelectedCourse(courseTitle);
    setEnquiryFocusTrigger((prev) => prev + 1);
  };

  const handleGeneralEnquireClick = () => {
    setEnquiryFocusTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#101B35]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#F59E0B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#101B35]"
      >
        Skip to main content
      </a>

      <DemoTopBar />
      <Navbar
        activeSection={activeSection}
        onEnquireClick={handleGeneralEnquireClick}
      />

      <main id="main-content">
        <HeroSection onEnquireClick={handleGeneralEnquireClick} />
        <HighlightsSection />
        <AboutSection />
        <CoursesSection onSelectCourse={handleSelectCourseForEnquiry} />
        <WhyChooseUsSection />
        <FacultySection />
        <ResultsSection />
        <TestimonialsSection />
        <ContactSection
          selectedCourse={selectedCourse}
          focusTrigger={enquiryFocusTrigger}
        />
      </main>

      <Footer onSelectCourse={handleSelectCourseForEnquiry} />
    </div>
  );
}
