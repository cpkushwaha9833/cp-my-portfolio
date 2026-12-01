import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import { GameButton, GameModal } from "./components/game";
import Mascot from "./components/mascot";
import { applyTheme, ThemeStyles, ThemeSwitcher } from "./components/theme";

const page = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Skills/>
      <Projects/>
      <Experience/>
      <Contact/>
      <></>
    </main>
  );
};

export default page;
