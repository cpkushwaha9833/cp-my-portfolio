"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Chip, Github, Linkedin, gradientText, Magnetic } from "./ui";

const RESUME_URL =
  "https://drive.google.com/file/d/1lO4gHB8nnTqqmcGTF5oD8s-EcsxCA_CK/view?usp=drivesdk";

const floatingTech = [
  { label: "Node.js", pos: "left-0 top-6", depth: 28, delay: 0 },
  { label: "Express.js", pos: "-right-2 top-24", depth: -34, delay: 0.6 },
  { label: "MySql", pos: "-left-4 bottom-16", depth: -22, delay: 1.1 },
  { label: "Angular", pos: "right-2 bottom-2", depth: 30, delay: 1.7 },
];

const Home: React.FC = () => {
  // Mouse parallax for the avatar cluster
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });
  const avatarRotY = useTransform(sx, [-1, 1], [-10, 10]);
  const avatarRotX = useTransform(sy, [-1, 1], [8, -8]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };
  const item = {
    hidden: { y: 36, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 80, damping: 15 },
    },
  };

  return (
    <section
      id="home"
      onMouseMove={onMove}
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-32 sm:px-6 lg:px-8"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        {/* ---------------- Left: text ---------------- */}
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to new opportunities
            </span>
          </motion.div>

          <motion.p variants={item} className="mt-8 text-xl font-medium text-slate-300 sm:text-2xl">
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-2 text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            Chandraprakash
            <br />
            <span className={gradientText}>Kushwaha</span>
          </motion.h1>

          <motion.div variants={item} className="mt-6">
            <TypingEffect
              texts={[
                "Node.js Backend Developer",
                "MERN Developer",
                "MEAN Developer",
                "Fast Learner",
                "Problem Solving",
              ]}
            />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            Building{" "}
            <span className="font-semibold text-[color:var(--c1)]">scalable backend systems</span>{" "}
            with clean code and{" "}
            <span className="font-semibold text-[color:var(--c2)]">modern technologies</span>.
            Turning complex ideas into{" "}
            <span className="font-semibold text-[color:var(--c3)]">
              efficient, reliable, and impactful solutions
            </span>
            .
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[var(--c1)] via-[var(--c2)] to-[var(--c3)] px-8 py-4 font-bold text-white shadow-[0_0_35px_rgb(var(--c2-rgb)/0.5)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">View Resume</span>
                <motion.span
                  className="relative"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.05] px-8 py-4 font-bold text-white backdrop-blur-md transition-colors hover:bg-white/10"
              >
                Get In Touch
              </a>
            </Magnetic>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex items-center gap-4">
            {[
              { icon: Linkedin, href: "https://www.linkedin.com/in/chandraprakash-kushwaha-85b44b22b", label: "LinkedIn" },
              { icon: Github, href: "https://github.com/cpkushwaha9833", label: "GitHub" },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -4, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-slate-200 backdrop-blur-md transition-colors hover:border-[rgb(var(--c2-rgb)/0.6)] hover:text-white"
              >
                <Icon className="h-5 w-5" />
              </motion.a>
            ))}
            <span className="ml-2 hidden h-px w-16 bg-white/20 sm:block" />
            <span className="hidden text-sm text-slate-500 sm:block">Mumbai, India</span>
          </motion.div>
        </motion.div>

        {/* ---------------- Right: avatar ---------------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, type: "spring", damping: 18 }}
          className="relative mx-auto h-[20rem] w-[20rem] sm:h-[24rem] sm:w-[24rem]"
          style={{ perspective: 1000 }}
        >
          {/* Rotating conic ring */}
          <motion.div
            className="absolute -inset-3 rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, var(--c1), var(--c2), var(--c3), var(--c1))",
              filter: "blur(2px)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute -inset-10 rounded-full bg-gradient-to-tr from-[rgb(var(--c1-rgb)/0.2)] via-[rgb(var(--c2-rgb)/0.2)] to-[rgb(var(--c3-rgb)/0.2)] blur-3xl"
            animate={{ scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 5, repeat: Infinity }}
          />

          <motion.div
            style={{ rotateX: avatarRotX, rotateY: avatarRotY, transformStyle: "preserve-3d" }}
            className="absolute inset-0 overflow-hidden rounded-full border-4 border-[color:var(--bg)] bg-[var(--bg2)] shadow-[0_0_60px_rgb(var(--c2-rgb)/0.45)]"
          >
            <Image
              src="/Images/my-pic2.jpeg"
              alt="Chandraprakash Kushwaha"
              fill
              priority
              sizes="(max-width: 640px) 20rem, 24rem"
              className="object-cover"
            />
          </motion.div>

          {/* Floating tech chips with depth parallax */}
          {floatingTech.map((t) => (
            <FloatChip key={t.label} {...t} mx={sx} my={sy} />
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500 sm:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Scroll
        <ArrowDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
};

const FloatChip = ({
  label,
  pos,
  depth,
  delay,
  mx,
  my,
}: {
  label: string;
  pos: string;
  depth: number;
  delay: number;
  mx: ReturnType<typeof useSpring>;
  my: ReturnType<typeof useSpring>;
}) => {
  const x = useTransform(mx, [-1, 1], [-depth, depth]);
  const y = useTransform(my, [-1, 1], [-depth, depth]);
  return (
    <motion.div style={{ x, y }} className={`absolute ${pos}`}>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay, ease: "easeInOut" }}
      >
        <Chip>
          <span className="mr-2 h-1.5 w-1.5 rounded-full bg-[var(--c1)] shadow-[0_0_8px_rgb(var(--c1-rgb)/1)]" />
          {label}
        </Chip>
      </motion.div>
    </motion.div>
  );
};

/* Typing effect */
const TypingEffect: React.FC<{ texts: string[] }> = ({ texts }) => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = texts[index];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (text === full) {
            setDeleting(true);
          } else {
            setText(full.substring(0, text.length + 1));
          }
        } else if (text === "") {
          setDeleting(false);
          setIndex((index + 1) % texts.length);
        } else {
          setText(full.substring(0, text.length - 1));
        }
      },
      !deleting && text === full ? 1800 : deleting ? 40 : 90
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, index, texts]);

  return (
    <div className="flex h-10 items-center gap-1 font-mono text-xl font-semibold text-[color:var(--c1)] sm:text-2xl">
      <span className="text-[color:var(--c2)]">&gt;</span>
      <span>{text}</span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="ml-0.5 inline-block h-6 w-[3px] bg-[var(--c3)]"
      />
    </div>
  );
};

export default Home;
