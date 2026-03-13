/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Hero } from "./components/Hero";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Certifications } from "./components/Certifications";
import { Footer } from "./components/Footer";
import { Background } from "./components/Background";
import { ThemeToggle } from "./components/ThemeToggle";

export default function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen text-[#1D1D1F] dark:text-[#F5F5F7] font-sans selection:bg-[#00B5E2] selection:text-white pb-12 relative transition-colors duration-500">
      <ThemeToggle isDark={isDark} toggle={() => setIsDark(!isDark)} />
      <Background />
      <main id="resume-content" className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Certifications />
      </main>
      <Footer />
    </div>
  );
}
