import { Nav } from "@/components/nav";
import { SectionRail } from "@/components/section-rail";
import { About, Contact, Education, ExperienceSection, Footer, Hero, Skills, Work } from "@/components/sections";

export default function Home() {
  return (
    <>
      {/* Colour fields behind everything, so the glass surfaces have something to blur. */}
      <div aria-hidden className="ambient pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <span />
        <span />
        <span />
      </div>
      <Nav />
      <SectionRail />
      {/* clip (not hidden): the full-width slider must not add a page scrollbar. */}
      <main className="flex-1 overflow-x-clip">
        <Hero />
        <About />
        <Work />
        <ExperienceSection />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
