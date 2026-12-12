import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import DevOps from '../components/DevOps';
import Achievements from '../components/Achievements';
import Education from '../components/Education';
import Learning from '../components/Learning';
import Footprint from '../components/Footprint';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home({ theme, onToggleTheme }) {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <DevOps />
        <Achievements />
        <Education />
        <Learning />
        <Footprint />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
