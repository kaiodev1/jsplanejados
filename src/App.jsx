import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Intro from "./components/Intro/Intro";
import Environments from "./components/Environments/Environments";
import Portfolio from "./components/Portfolio/Portfolio";
import Benefits from "./components/Benefits/Benefits";
import Process from "./components/Process/Process";
import VisualBreak from "./components/VisualBreak/VisualBreak";
import About from "./components/About/About";
import Testimonials from "./components/Testimonials/Testimonials";
import Contact from "./components/Contact/Contact";
import FinalCTA from "./components/FinalCTA/FinalCTA";
import Footer from "./components/Footer/Footer";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import MobileBar from "./components/MobileBar/MobileBar";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Environments />
        <Portfolio />
        <Benefits />
        <Process />
        <VisualBreak />
        <About />
        <Testimonials />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
      <MobileBar />
    </>
  );
}
