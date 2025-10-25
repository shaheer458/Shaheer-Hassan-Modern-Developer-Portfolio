"use client";

import Hero from "./hero/page";
import About from "./about/page";
import Projects from "./projects/page";
import Skills from "./skills/page";
import Contact from "./contact/page";

export default function Home() {
  return (
    <main className="flex flex-col scroll-smooth bg-[#0f1724] text-[#e6eef8]">
      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center">
        <Hero />
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center bg-[#0b1220]">
        <About />
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center justify-center">
        <Projects />
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center justify-center bg-[#0b1220]">
        <Skills />
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center">
        <Contact />
      </section>
    </main>
  );
}
