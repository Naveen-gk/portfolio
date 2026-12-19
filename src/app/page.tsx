import { Nav } from "@/components/nav";
import { About, Contact, Education, ExperienceSection, Footer, Hero, Skills, Work } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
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
