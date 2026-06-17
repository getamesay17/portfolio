"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SkillOrbs from "@/components/SkillOrbs";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import OtherSkills from "@/components/OtherSkills";
import Contact from "@/components/Contact";
import AIAssistant from "@/components/AIAssistant";
import BootSequence from "@/components/BootSequence";

export default function Home() {
  const [booted, setBooted] = useState(false);

  return (
    <>
      {!booted && <BootSequence onComplete={() => setBooted(true)} />}
      <div className={`transition-opacity duration-1000 ${booted ? "opacity-100" : "opacity-0"}`}>
        <Hero />
        <About />
        <SkillOrbs />
        <Experience />
        <Projects />
        <InteractiveTerminal />
        <OtherSkills />
        <Contact />
        <AIAssistant />
      </div>
    </>
  );
}
