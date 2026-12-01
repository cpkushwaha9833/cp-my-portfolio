"use client";

import { motion } from "framer-motion";
import { Bug, Code, Database, Search, Server, Zap } from "lucide-react";
import { Reveal, SectionHeading, TiltCard } from "./ui";

const services = [
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Building scalable and maintainable backend applications using Node.js, Express.js, and NestJS",
    gradient: "from-[var(--c1)] to-[var(--c2)]",
    glow: "rgb(var(--c1-rgb)/0.28)",
  },
  {
    icon: Database,
    title: "Database Management",
    description:
      "Working with MySQL to design, optimize, and manage application data",
    gradient: "from-[var(--c2)] to-[var(--c3)]",
    glow: "rgb(var(--c1-rgb)/0.28)",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Improving application performance through efficient queries, Redis caching, and optimized backend logic",
    gradient: "from-[var(--c3)] to-[var(--c1)]",
    glow: "rgb(var(--c3-rgb)/0.28)",
  },
  {
    icon: Code,
    title: "REST API Development",
    description:
      "Designing secure, efficient, and well-structured RESTful APIs for seamless application communication, and integrating third-party APIs",
    gradient: "from-[var(--c1)] to-[var(--c2)]",
    glow: "rgb(var(--c2-rgb)/0.28)",
  },
  {
    icon: Search,
    title: "Search & Data Integration",
    description:
      "Implementing search functionality and data processing workflows using Apache Solr and automated integrations",
    gradient: "from-[var(--c2)] to-[var(--c3)]",
    glow: "rgb(var(--c1-rgb)/0.28)",
  },
  {
    icon: Bug,
    title: "Debugging & Code Quality",
    description:
      "Troubleshooting issues, writing maintainable code, and improving code quality through testing and optimization",
    gradient: "from-[var(--c3)] to-[var(--c1)]",
    glow: "rgb(var(--c3-rgb)/0.28)",
  },
];

const profileLines = [
  { k: "name", v: '"Chandraprakash Kushwaha"' },
  { k: "role", v: '"Full Stack / Node.js Developer"' },
  { k: "experience", v: '"3+ years"' },
  { k: "location", v: '"Mumbai, India"' },
  {
    k: "stack",
    v: '["Node.js", "Express", "Nest.js", "MySQL", "Redis", "Solr", "Angular", "React"]',
  },
  { k: "openToWork", v: "true" },
];

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="About Me"
          subtitle="A backend-focused engineer who enjoys turning messy data and complex requirements into clean, reliable systems."
        />

        {/* Profile card + bio */}
        <div className="mb-24 grid items-stretch gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <TiltCard glow="rgb(var(--c1-rgb)/0.22)" className="h-full">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-400/80" />
                <span className="ml-3 font-mono text-xs text-slate-500">
                  profile.ts
                </span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-slate-300">
                <code>
                  <span className="text-[color:var(--c2)]">const</span>{" "}
                  <span className="text-[color:var(--c1)]">developer</span> = {"{"}
                  {"\n"}
                  {profileLines.map((l) => (
                    <span key={l.k} className="block whitespace-pre-wrap pl-4">
                      <span className="text-[color:var(--c3)]">{l.k}</span>:{" "}
                      <span className="text-emerald-300">{l.v}</span>,
                    </span>
                  ))}
                  {"}"};
                </code>
              </pre>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <TiltCard glow="rgb(var(--c2-rgb)/0.2)" max={3}>
              <div className="space-y-5 p-8 text-base leading-relaxed text-slate-300 sm:p-10 sm:text-lg">
                <p>
                  I&apos;m a passionate{" "}
                  <span className="font-semibold text-[color:var(--c1)]">Full Stack Developer</span> and{" "}
                  <span className="font-semibold text-[color:var(--c2)]">Node.js Developer</span>{" "}
                  with 3+ years of experience in backend development, specializing in{" "}
                  <span className="font-semibold text-[color:var(--c3)]">
                    Node.js, Express.js, MySQL, MongoDB, Redis, Angular, React.js, Next.js and Apache Solr
                  </span>
                  . I enjoy building scalable, reliable, and efficient applications using clean code
                  and practical engineering approaches.
                </p>
                <p>
                  My experience includes developing{" "}
                  <span className="font-semibold text-[color:var(--c1)]">RESTful APIs</span>, working with
                  databases, integrating third-party services, optimizing application performance,
                  and building backend systems that support real-world business requirements.
                </p>
                <p>
                  I&apos;m passionate about continuously{" "}
                  <span className="font-semibold text-[color:var(--c2)]">
                    learning new technologies, improving my problem-solving skills
                  </span>
                  , and exploring modern development approaches to build better software.
                </p>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        {/* What I do */}
        <Reveal>
          <h3 className="mb-10 text-center text-3xl font-bold text-white">What I Do</h3>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <TiltCard glow={s.glow}>
                  <div className="p-6">
                    <motion.div
                      whileHover={{ rotate: -8, scale: 1.1 }}
                      className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${s.gradient} shadow-lg`}
                    >
                      <Icon className="h-7 w-7 text-white" />
                    </motion.div>
                    <h4 className="mb-2 text-xl font-bold text-white">{s.title}</h4>
                    <p className="leading-relaxed text-slate-400">{s.description}</p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
