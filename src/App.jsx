import { useEffect } from 'react';
import siteData from './data/siteData.json';
import { useActiveSection } from './hooks/useActiveSection';
import { applyInitialHashScroll, scrollToSection } from './utils/scroll';
import SeoHead from './components/SeoHead';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const {
  company,
  images,
  metrics,
  services,
  projects,
  machinery,
  aboutHighlights,
  serviceOptions,
  copy,
} = siteData;

export default function App() {
  const activeSection = useActiveSection();

  useEffect(() => {
    applyInitialHashScroll();

    const onHashChange = () => applyInitialHashScroll();
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <>
      <SeoHead company={company} />
      <a
        href="#main-content"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('home', { updateHash: false });
          document.getElementById('main-content')?.focus({ preventScroll: true });
        }}
      >
        Skip to main content
      </a>

      <TopBar company={company} />
      <Navbar company={company} activeSection={activeSection} />

      <main id="main-content" tabIndex={-1}>
        <Hero company={company} metrics={metrics} heroImage={images.hero} />
        <Services services={services} intro={copy.servicesIntro} />
        <Projects projects={projects} intro={copy.projectsIntro} />
        <About
          company={company}
          machinery={machinery}
          highlights={aboutHighlights}
          intro={copy.aboutIntro}
        />
        <Contact
          company={company}
          serviceOptions={serviceOptions}
          whatsappNumber={company.whatsappNumber}
          intro={copy.contactIntro}
          formNote={copy.formNote}
        />
      </main>

      <Footer company={company} />
      <FloatingWhatsApp whatsappNumber={company.whatsappNumber} />
    </>
  );
}