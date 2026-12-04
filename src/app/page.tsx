import BootPreloader from "@/components/BootPreloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeStrip from "@/components/MarqueeStrip";
import IntroSection from "@/components/IntroSection";
import Projects from "@/components/Projects";
import ServicesAndProcess from "@/components/ServicesAndProcess";
import SkillsCharts from "@/components/SkillsCharts";
import PerformanceAndExperience from "@/components/PerformanceAndExperience";
import AboutAndFaq from "@/components/AboutAndFaq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#09090B]">
      <BootPreloader />
      <Navbar />
      <main className="relative z-10 flex-1 bg-[#09090B]">
        <Hero />
        <MarqueeStrip />
        <IntroSection />
        <Projects />
        <ServicesAndProcess />
        <SkillsCharts />
        <PerformanceAndExperience />
        <AboutAndFaq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
