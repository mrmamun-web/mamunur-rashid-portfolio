import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/sections/Footer";
import Brief from "@/components/sections/Brief";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Engineering from "@/components/sections/Engineering";
import TechnicalExpertise from "@/components/sections/technical-expertise";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="portfolio-shell">
      <Sidebar />

      <main className="portfolio-content">
        <Brief />

        <section id="about">
          <About />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="engineering">
          <Engineering />
        </section>

        <TechnicalExpertise />

        <section id="experience">
          <Experience />
        </section>

        <section id="contact">
          <Contact />
        </section>

        <Footer />
      </main>
    </div>
  );
}



