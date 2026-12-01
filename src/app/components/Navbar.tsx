"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { CursorGlow, ScrollProgress } from "./ui";
import { ThemeStyles, ThemeSwitcher } from "./theme";
import Mascot from "./mascot";
import { GameButton, GameModal } from "./game";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Experience", id: "experience" },
  { name: "Contact", id: "contact" },
];

const RESUME_URL =
  "https://drive.google.com/file/d/1lO4gHB8nnTqqmcGTF5oD8s-EcsxCA_CK/view?usp=drivesdk";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ThemeStyles />
      <ScrollProgress />
      <CursorGlow />
      <Mascot />
      <GameModal />

      {/* Floating dock: theme switcher + game */}
      <div className="fixed bottom-4 left-4 z-50 flex flex-col items-start gap-3">
        <ThemeSwitcher />
        <GameButton />
      </div>

      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, type: "spring", damping: 18 }}
        className="fixed inset-x-0 top-4 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-5xl"
      >
        <div
          className={`flex items-center justify-between rounded-full border px-3 py-2 backdrop-blur-xl transition-all duration-500 sm:px-4 ${
            isScrolled
              ? "border-white/15 bg-[rgb(var(--bg2-rgb)/0.8)] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]"
              : "border-white/10 bg-white/[0.05]"
          }`}
        >
          {/* Logo */}
          <a href="#home" className="group flex items-center gap-3 pl-1">
            <motion.span
              whileHover={{ rotate: 12, scale: 1.08 }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[var(--c1)] via-[var(--c2)] to-[var(--c3)] text-sm font-black text-white shadow-[0_0_24px_rgb(var(--c2-rgb)/0.55)]"
            >
              CP
            </motion.span>
            <span className="hidden text-sm font-bold tracking-wide text-white sm:block">
              Chandraprakash
              <span className="ml-1 text-slate-400">Kushwaha</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActive(item.id)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[rgb(var(--c1-rgb)/0.25)] via-[rgb(var(--c2-rgb)/0.25)] to-[rgb(var(--c3-rgb)/0.25)] ring-1 ring-white/15"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full bg-gradient-to-r from-[var(--c1)] via-[var(--c2)] to-[var(--c3)] px-5 py-2 text-sm font-bold text-white shadow-[0_0_24px_rgb(var(--c2-rgb)/0.45)] transition-transform hover:scale-105 sm:block"
            >
              Resume
            </a>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="mt-3 overflow-hidden rounded-3xl border border-white/10 bg-[rgb(var(--bg2-rgb)/0.9)] p-3 backdrop-blur-2xl md:hidden"
            >
              {navItems.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => {
                    setActive(item.id);
                    setOpen(false);
                  }}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold ${
                    active === item.id
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5"
                  }`}
                >
                  {item.name}
                  <span className="text-slate-500">→</span>
                </motion.a>
              ))}
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block rounded-2xl bg-gradient-to-r from-[var(--c1)] via-[var(--c2)] to-[var(--c3)] px-4 py-3 text-center font-bold text-white"
              >
                View Resume
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
