import { useEffect, useState } from 'react';
import { ProjectCaseStudy } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeDivider } from './components/MarqueeDivider';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('codiac-theme') === 'dark';
  });
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [inquirySubject, setInquirySubject] = useState<string | undefined>(undefined);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('codiac-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('codiac-theme', 'light');
    }
  }, [isDark]);

  const scrollToContact = (projectTitle?: string) => {
    if (projectTitle) {
      setInquirySubject(projectTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] dark:bg-[#09090B] text-zinc-950 dark:text-zinc-50 transition-colors duration-200">
      <Navbar onOpenContact={() => scrollToContact()} />

      <main>
        <Hero
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onStartProject={() => scrollToContact()}
        />

        <MarqueeDivider />

        <ProjectsSection onSelectProject={setSelectedProject} />

        <ServicesSection />

        <ExperienceSection />

        <ContactSection preselectedSubject={inquirySubject} />
      </main>

      <Footer />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquireProject={(title) => scrollToContact(title)}
      />
    </div>
  );
}
