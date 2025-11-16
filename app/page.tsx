"use client";

import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <section id="about" className="section">
          <div className="container">
            <About />
          </div>
        </section>
        <section id="skills" className="section">
          <div className="container">
            <Skills />
          </div>
        </section>
        <section id="projects" className="section">
          <div className="container">
            <Projects />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
