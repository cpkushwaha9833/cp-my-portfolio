"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

const SIZE = 72;

const sectionLines: Record<string, string> = {
  home: "Hi, I'm Bit! 👋 Tap anywhere and I'll run there.",
  about: "Meet the developer behind the code.",
  skills: "Node, Solr, Redis, Airflow… all the good stuff.",
  projects: "Take a look at these builds!",
  experience: "3+ years of shipping real systems.",
  contact: "Say hello. He replies within 24 hours!",
};
const tapLines = ["On my way!", "Wheee!", "Beep boop 🤖", "Let's gooo!", "Coming!"];

const interactive = "a,button,input,textarea,select,label,[data-no-mascot]";

export default function Mascot() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 70, damping: 14, mass: 0.9 });
  const sy = useSpring(y, { stiffness: 70, damping: 14, mass: 0.9 });
  const eyeX = useMotionValue(0);
  const eyeY = useMotionValue(0);

  const [moving, setMoving] = useState(false);
  const [facing, setFacing] = useState(1);
  const [bubble, setBubble] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [placement, setPlacement] = useState({ left: false, below: false });

  const parked = useRef<{ x: number; pageY: number } | null>(null);
  const lastScroll = useRef(0);
  const menuRef = useRef(false);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    menuRef.current = menu;
  }, [menu]);

  const say = (text: string, ms = 3500) => {
    setBubble(text);
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(() => setBubble(null), ms);
  };

  /* Where the mascot wants to be right now */
  useEffect(() => {
    const target = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (parked.current) {
        const py = parked.current.pageY - window.scrollY;
        if (py < -80 || py > vh + 80) {
          parked.current = null; // scrolled away: rejoin the scroll lane
        } else {
          return { x: parked.current.x - SIZE / 2, y: py - SIZE + 8 };
        }
      }
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      return { x: vw - SIZE - 16, y: 96 + p * Math.max(0, vh - SIZE - 190) };
    };

    let raf = 0;
    let wasMoving = false;
    let face = 1;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const t = target();
      x.set(t.x);
      y.set(t.y);

      const dx = t.x - sx.get();
      const dy = t.y - sy.get();
      const dist = Math.hypot(dx, dy);
      const isMoving = dist > 10 || Date.now() - lastScroll.current < 200;
      if (isMoving !== wasMoving) {
        wasMoving = isMoving;
        setMoving(isMoving);
      }
      if (Math.abs(dx) > 8 && Math.sign(dx) !== face) {
        face = Math.sign(dx);
        setFacing(face);
      }
    };
    loop();

    const onScroll = () => (lastScroll.current = Date.now());
    window.addEventListener("scroll", onScroll, { passive: true });

    /* Eyes follow the pointer */
    const onMove = (e: MouseEvent) => {
      const cx = sx.get() + SIZE / 2;
      const cy = sy.get() + SIZE / 3;
      eyeX.set(Math.max(-4, Math.min(4, (e.clientX - cx) / 40)));
      eyeY.set(Math.max(-3, Math.min(3, (e.clientY - cy) / 40)));
    };
    window.addEventListener("mousemove", onMove);

    /* Tap / click anywhere: run there (ignores scroll gestures and UI) */
    let down: { x: number; y: number; t: number } | null = null;
    const onDown = (e: PointerEvent) => {
      down = { x: e.clientX, y: e.clientY, t: Date.now() };
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      const quick = Date.now() - down.t < 450;
      down = null;
      if (moved > 10 || !quick) return;
      const el = e.target as Element | null;
      if (el?.closest(interactive)) return;
      if (menuRef.current) {
        setMenu(false);
        return;
      }
      parked.current = { x: e.clientX, pageY: e.clientY + window.scrollY };
      say(tapLines[Math.floor(Math.random() * tapLines.length)], 1800);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    /* Close menu on outside tap */
    const onOutside = (e: PointerEvent) => {
      if (menuRef.current && rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setMenu(false);
      }
    };
    document.addEventListener("pointerdown", onOutside);

    /* Say something when the section changes */
    const ids = ["home", "about", "skills", "projects", "experience", "contact"];
    let first = true;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting && sectionLines[en.target.id]) {
            if (first && en.target.id === "home") {
              first = false;
              setTimeout(() => say(sectionLines.home, 4500), 1400);
            } else {
              first = false;
              say(sectionLines[en.target.id]);
            }
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerdown", onOutside);
      if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Decide which side/direction the bubble opens (so it never leaves the screen)
  useEffect(() => {
    if (!bubble && !menu) return;
    setPlacement({ left: sx.get() < 200, below: sy.get() < 150 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bubble, menu]);

  const popPos = `${placement.left ? "left-0" : "right-0"} ${
    placement.below ? "top-full mt-2" : "bottom-full mb-2"
  }`;

  return (
    <motion.div
      ref={rootRef}
      style={{ x: sx, y: sy, width: SIZE, height: SIZE }}
      className="pointer-events-none fixed left-0 top-0 z-[45]"
    >
      <AnimatePresence>
        {bubble && !menu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85 }}
            className={`absolute w-52 rounded-2xl border border-white/15 bg-[rgb(var(--bg2-rgb)/0.92)] px-4 py-2.5 text-sm font-medium text-slate-100 shadow-xl backdrop-blur-xl ${popPos}`}
          >
            {bubble}
          </motion.div>
        )}
        {menu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`pointer-events-auto absolute w-52 rounded-2xl border border-white/15 bg-[rgb(var(--bg2-rgb)/0.95)] p-2 shadow-2xl backdrop-blur-2xl ${popPos}`}
          >
            {[
              {
                label: "🎮  Play Bug Runner",
                action: () => window.dispatchEvent(new Event("open-game")),
              },
              {
                label: "🎨  Next theme",
                action: () => window.dispatchEvent(new Event("cycle-theme")),
              },
              {
                label: "🏃  Follow my scroll",
                action: () => {
                  parked.current = null;
                  say("Back on the scroll lane!", 1800);
                },
              },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  item.action();
                  setMenu(false);
                }}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setMenu((m) => !m)}
        aria-label="Bit the mascot: open menu"
        className="pointer-events-auto block h-full w-full cursor-pointer"
        animate={{ y: moving ? [0, -9, 0] : [0, -3, 0] }}
        transition={{
          duration: moving ? 0.35 : 2.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
      >
        <motion.div animate={{ scaleX: facing }} transition={{ duration: 0.15 }} className="h-full w-full">
          <Bit moving={moving} eyeX={eyeX} eyeY={eyeY} />
        </motion.div>
      </motion.button>
    </motion.div>
  );
}

function Bit({
  moving,
  eyeX,
  eyeY,
}: {
  moving: boolean;
  eyeX: ReturnType<typeof useMotionValue<number>>;
  eyeY: ReturnType<typeof useMotionValue<number>>;
}) {
  const leg = (delay: number) => ({
    animate: { y: moving ? [0, -5, 0] : 0 },
    transition: { duration: 0.3, repeat: Infinity, delay },
  });
  return (
    <svg viewBox="0 0 72 72" className="h-full w-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="bit-head" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--c1)" }} />
          <stop offset="1" style={{ stopColor: "var(--c2)" }} />
        </linearGradient>
        <linearGradient id="bit-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--c2)" }} />
          <stop offset="1" style={{ stopColor: "var(--c3)" }} />
        </linearGradient>
      </defs>

      <ellipse cx="36" cy="68" rx="15" ry="3" fill="black" opacity="0.35" />

      {/* legs */}
      <motion.rect x="26" y="54" width="7" height="13" rx="3.5" style={{ fill: "var(--c2)" }} {...leg(0)} />
      <motion.rect x="39" y="54" width="7" height="13" rx="3.5" style={{ fill: "var(--c2)" }} {...leg(0.15)} />

      {/* body */}
      <rect x="18" y="32" width="36" height="26" rx="12" fill="url(#bit-body)" />
      <circle cx="36" cy="46" r="3.5" style={{ fill: "var(--bg)" }} opacity="0.55" />
      {/* arms */}
      <motion.circle cx="14" cy="45" r="5" style={{ fill: "var(--c3)" }} animate={{ y: moving ? [0, -6, 0] : 0 }} transition={{ duration: 0.3, repeat: Infinity }} />
      <motion.circle cx="58" cy="45" r="5" style={{ fill: "var(--c3)" }} animate={{ y: moving ? [0, -6, 0] : 0 }} transition={{ duration: 0.3, repeat: Infinity, delay: 0.15 }} />

      {/* antenna */}
      <line x1="36" y1="9" x2="36" y2="2" strokeWidth="2.5" strokeLinecap="round" style={{ stroke: "var(--c2)" }} />
      <motion.circle cx="36" cy="2" r="3.2" style={{ fill: "var(--c3)" }} animate={{ opacity: [1, 0.35, 1] }} transition={{ duration: 1.4, repeat: Infinity }} />

      {/* head */}
      <rect x="10" y="9" width="52" height="36" rx="17" fill="url(#bit-head)" />
      <rect x="17" y="16" width="38" height="22" rx="11" style={{ fill: "var(--bg)" }} />
      <motion.g style={{ x: eyeX, y: eyeY }}>
        <circle cx="29" cy="27" r="4.2" style={{ fill: "var(--c1)" }} />
        <circle cx="43" cy="27" r="4.2" style={{ fill: "var(--c1)" }} />
        <circle cx="30.2" cy="25.8" r="1.2" fill="white" />
        <circle cx="44.2" cy="25.8" r="1.2" fill="white" />
      </motion.g>
    </svg>
  );
}
