import { useEffect } from 'react';
import siteData from './data/siteData.json';
import { useActiveSection } from './hooks/useActiveSection';
import { applyInitialHashScroll, scrollToSection } from './utils/scroll';
import SeoHead from './components/SeoHead';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Slideshow from './components/Slideshow';
import BannerTicker from './components/BannerTicker';
import WorkVideos from './components/WorkVideos';
import WorkVideoStrip from './components/WorkVideoStrip';
import Services from './components/Services';
import Process from './components/Process';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { useReveal } from './hooks/useReveal';

const {
  company,
  images,
  heroSlides,
  workshopSlides,
  workVideos,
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
  useReveal();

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
        <Hero
          company={company}
          metrics={metrics}
          heroImage={images.hero}
          heroSlides={heroSlides}
        />
        <BannerTicker />
        <Slideshow slides={workshopSlides} intro={copy.workshopIntro} />
        <WorkVideoStrip videos={workVideos} />
        <Services services={services} intro={copy.servicesIntro} />
        <Process intro={copy.processIntro} />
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
      <WorkVideos videos={workVideos} />
      <FloatingWhatsApp whatsappNumber={company.whatsappNumber} />
    </>
  );
}