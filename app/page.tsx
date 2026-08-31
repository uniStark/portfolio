import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import MissionStatement from "@/components/MissionStatement";
import FeaturedProjects from "@/components/FeaturedProjects";
import BuildTelemetry from "@/components/BuildTelemetry";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <MissionStatement />
        <FeaturedProjects />
        <BuildTelemetry />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
