import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SkillsCharts from "@/components/SkillsCharts";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import AiWorkflow from "@/components/AiWorkflow";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#09090B]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SkillsCharts />
        <Experience />
        <Projects />
        <AiWorkflow />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
