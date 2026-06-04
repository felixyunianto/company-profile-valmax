import Navbar from "@/components/Navbar/navbar";
import Hero from "@/components/Sections/hero";
import Stats from "@/components/Sections/stats";
import Services from "@/components/Sections/services";
import Projects from "@/components/Sections/projects";
import Process from "@/components/Sections/process";
import Testimonials from "@/components/Sections/testimonials";
import CTA from "@/components/Sections/cta";

export default function Home() {
  return (
    <main className="bg-[#05050a] text-white overflow-x-clip">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Projects />
      <Process />
      <Testimonials />
       <CTA />
    </main>
  );
}