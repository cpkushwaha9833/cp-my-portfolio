"use client";

import { Code2, Cpu, Database, Terminal } from "lucide-react";
import { Counter, Marquee, Reveal, SectionHeading, TiltCard } from "./ui";

const skillCategories = [
  {
    title: "Backend",
    icon: Database,
    gradient: "from-[var(--c1)] to-[var(--c2)]",
    glow: "rgb(var(--c1-rgb)/0.28)",
    skills: ["Node.js", "Express.js", "Nest.js", "REST APIs", "Authentication", "Microservices"],
  },
  {
    title: "Data & Search",
    icon: Cpu,
    gradient: "from-[var(--c2)] to-[var(--c3)]",
    glow: "rgb(var(--c2-rgb)/0.28)",
    skills: ["MySQL", "MongoDB", "Redis", "Apache Solr", "Apache Airflow", "SQL Optimization"],
  },
  {
    title: "Frontend",
    icon: Code2,
    gradient: "from-[var(--c3)] to-[var(--c1)]",
    glow: "rgb(var(--c1-rgb)/0.28)",
    skills: ["React.js", "Next.js", "TypeScript", "Angular", "Tailwind CSS"],
  },
  {
    title: "DevOps & Tools",
    icon: Terminal,
    gradient: "from-[var(--c1)] to-[var(--c2)]",
    glow: "rgb(var(--c3-rgb)/0.28)",
    skills: ["Git", "GitHub", "AWS", "Jenkins", "Kafka", "Winston"],
  },
];

const stats = [
  { value: 3, suffix: "+", label: "Years of Experience" },
  { value: 65, suffix: "", label: "Supplier APIs Integrated" },
  { value: 15, suffix: "", label: "Enterprise Clients" },
  { value: 50, suffix: "%", label: "Faster DB Writes" },
];

const marqueeA = [
  "Node.js", "Express.js", "Nest.js", "TypeScript", "MySQL", "Redis",
  "Apache Solr", "Airflow",
];
const marqueeB = [
  "React.js", "Next.js", "Angular", "MongoDB", "AWS", "Jenkins", "Git", "Kafka",
];

const Pill = ({ text }: { text: string }) => (
  <span className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.05] px-6 py-3 text-base font-semibold text-slate-200 backdrop-blur-md">
    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-gradient-to-r from-[var(--c1)] to-[var(--c3)]" />
    {text}
  </span>
);

const SkillsPage = () => {
  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="My Skills"
          subtitle="The tools and technologies I use to build fast, reliable products."
        />

        {/* Stats */}
        <div className="mb-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl">
                <div className="bg-gradient-to-r from-[var(--c1)] via-[var(--c2)] to-[var(--c3)] bg-clip-text text-4xl font-black text-transparent sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-sm font-medium text-slate-400">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Category cards */}
        <div className="mb-20 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Reveal key={cat.title} delay={(i % 2) * 0.1}>
                <TiltCard glow={cat.glow}>
                  <div className="p-7">
                    <div className="mb-6 flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${cat.gradient} shadow-lg`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">{cat.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-medium text-slate-200 transition-all hover:-translate-y-0.5 hover:border-[rgb(var(--c2-rgb)/0.5)] hover:bg-white/10"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        {/* Tech marquee */}
        <Reveal>
          <h3 className="mb-8 text-center text-3xl font-bold text-white">Tech Universe</h3>
          <div className="space-y-4">
            <Marquee duration={32}>
              {marqueeA.map((t) => (
                <Pill key={t} text={t} />
              ))}
            </Marquee>
            <Marquee reverse duration={36}>
              {marqueeB.map((t) => (
                <Pill key={t} text={t} />
              ))}
            </Marquee>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default SkillsPage;
