import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/hero/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Work from './components/sections/Work';
import WhyUs from './components/sections/WhyUs';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Work />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
