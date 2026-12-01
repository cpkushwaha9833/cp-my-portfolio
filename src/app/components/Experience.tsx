"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Briefcase, Code2, Rocket, Target, Users } from "lucide-react";
import { Chip, Reveal, SectionHeading, TiltCard } from "./ui";

const experiences = [
  {
    title: "Software Engineer",
    company: "Vernost Marketing Technology",
    location: "Mumbai, India",
    period: "April 2024 - March 2026",
    description:
      "Built and maintained Simply Sorted (S2), a supplier master data platform that unifies hotel content from 65 supplier APIs for 15 enterprise clients.",
    achievements: [
      "Built ingestion pipelines consolidating hotel content from 65 supplier APIs into a master dataset of 30-80 lakh records.",
      "Designed SQL deduplication and mapping logic, with per-client configurations and supplier priority rules.",
      "Improved insert/update performance by 50% using bulk operations and SQL query optimization.",
      "Built Solr faceted search with Redis caching, delivering 250-350 ms response times.",
      "Automated supplier data refresh with Apache Airflow DAGs, removing manual updates.",
      "Built Angular admin dashboards for bulk hotel and client data management with search and multi-criteria filters.",
    ],
    tech: ["Node.js", "MySQL", "Apache Solr", "Redis", "Airflow", "Angular"],
    gradient: "from-[var(--c1)] to-[var(--c2)]",
    glow: "rgb(var(--c1-rgb)/0.28)",
    icon: Briefcase,
  },
  {
    title: "Junior Software Engineer",
    company: "Vernost Marketing Technology",
    location: "Mumbai, India",
    period: "February 2023 - April 2024",
    description:
      "Built high-performance search and REST APIs for hotel content within a microservices and API Gateway architecture.",
    achievements: [
      "Built a Solr Autosuggest API with polygon and multi-polygon geo-search for location-based hotel results.",
      "Used Redis caching to cut API response times.",
      "Developed REST APIs for hotel images, amenities, room details and client-specific supplier data.",
      "Implemented centralized logging with Winston to improve monitoring and debugging.",
      "Managed deployments and releases across development and production using Jenkins.",
    ],
    tech: ["Node.js", "Express.js", "Apache Solr", "Redis", "Winston", "Jenkins"],
    gradient: "from-[var(--c2)] to-[var(--c3)]",
    glow: "rgb(var(--c2-rgb)/0.28)",
    icon: Rocket,
  },
];

const competencies = [
  {
    category: "Technical Expertise",
    icon: Code2,
    gradient: "from-[var(--c3)] to-[var(--c1)]",
    skills: [
      { name: "Backend Development", desc: "Node.js, Express.js, Nest.js, REST APIs and microservices" },
      { name: "Search & Caching", desc: "Apache Solr faceted search and Redis caching, with 250-350 ms responses" },
      { name: "Database Design", desc: "MySQL schema design and SQL optimization, with 50% faster writes" },
      { name: "Data Pipelines", desc: "Airflow DAGs and ETL pipelines across 65 supplier APIs" },
    ],
  },
  {
    category: "Leadership & Collaboration",
    icon: Users,
    gradient: "from-[var(--c1)] to-[var(--c2)]",
    skills: [
      { name: "Cross-Functional Teamwork", desc: "Working with cross-functional teams for seamless feature delivery" },
      { name: "Agile Delivery", desc: "Shipping features in Agile teams using Git, Bitbucket and Jira" },
      { name: "Release Management", desc: "Jenkins deployments across development and production" },
      { name: "Enterprise Client Support", desc: "Per-client configurations and supplier priority rules for 15 clients" },
    ],
  },
  {
    category: "Problem Solving",
    icon: Target,
    gradient: "from-[var(--c2)] to-[var(--c3)]",
    skills: [
      { name: "Data Deduplication & Mapping", desc: "SQL logic for clean master records across overlapping suppliers" },
      { name: "Performance Optimization", desc: "Bulk operations, query tuning and Redis caching for speed at scale" },
      { name: "Debugging & Refactoring", desc: "Fixing bugs and refactoring code across data pipelines and APIs" },
      { name: "Code Quality", desc: "Maintainable code with SonarQube checks and Jest testing" },
    ],
  },
  {
    category: "Innovation & Growth",
    icon: Rocket,
    gradient: "from-[var(--c3)] to-[var(--c1)]",
    skills: [
      { name: "Workflow Automation", desc: "Replacing manual supplier data refreshes with Airflow pipelines" },
      { name: "AI-Assisted Development", desc: "Using Claude, ChatGPT and Copilot to build and debug faster" },
      { name: "Observability", desc: "Centralized logging with Winston for monitoring and debugging" },
      { name: "Continuous Learning", desc: "Exploring Next.js, Kafka, MongoDB and PostgreSQL" },
    ],
  },
];

const ExperiencePage = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="experience" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="My Journey"
          subtitle="Where I've worked and what I've delivered."
        />

        {/* Timeline */}
        <div ref={timelineRef} className="relative mb-28">
          {/* Track + progress line */}
          <div className="absolute bottom-0 left-5 top-0 w-px bg-white/10 md:left-1/2" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute bottom-0 left-5 top-0 w-px origin-top bg-gradient-to-b from-[var(--c1)] via-[var(--c2)] to-[var(--c3)] md:left-1/2"
          />

          <div className="space-y-14">
            {experiences.map((exp, i) => {
              const Icon = exp.icon;
              const left = i % 2 === 0;
              return (
                <div
                  key={exp.title + exp.period}
                  className="relative grid md:grid-cols-2 md:gap-14"
                >
                  {/* Node */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className={`absolute left-5 top-8 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br ${exp.gradient} shadow-[0_0_28px_rgb(var(--c2-rgb)/0.6)] ring-4 ring-[color:var(--bg)] md:left-1/2`}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </motion.div>

                  <div
                    className={`pl-14 md:pl-0 ${
                      left ? "md:col-start-1" : "md:col-start-2"
                    }`}
                  >
                    <Reveal y={40}>
                      <TiltCard glow={exp.glow} max={4}>
                        <div className="p-7">
                          <span className="inline-block rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-[color:var(--c1)]">
                            {exp.period}
                          </span>
                          <h3 className="mt-4 text-2xl font-bold text-white">
                            {exp.title}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-slate-400">
                            {exp.company} · {exp.location}
                          </p>
                          <p className="mt-4 leading-relaxed text-slate-300">
                            {exp.description}
                          </p>
                          <ul className="mt-5 space-y-2.5">
                            {exp.achievements.map((a) => (
                              <li
                                key={a}
                                className="flex gap-3 text-sm leading-relaxed text-slate-400"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[var(--c1)] to-[var(--c3)]" />
                                {a}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-6 flex flex-wrap gap-2">
                            {exp.tech.map((t) => (
                              <Chip key={t}>{t}</Chip>
                            ))}
                          </div>
                        </div>
                      </TiltCard>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <CoreCompetencies />
      </div>
    </section>
  );
};

/* Tabbed core competencies */
const CoreCompetencies = () => {
  const [active, setActive] = useState(0);
  const current = competencies[active];

  return (
    <Reveal>
      <h3 className="mb-8 text-center text-3xl font-bold text-white">
        Core Competencies
      </h3>

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {competencies.map((c, i) => {
          const Icon = c.icon;
          const isActive = i === active;
          return (
            <button
              key={c.category}
              onClick={() => setActive(i)}
              className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                isActive ? "text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="competency-pill"
                  className={`absolute inset-0 rounded-full bg-gradient-to-r ${c.gradient} opacity-90`}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {!isActive && (
                <span className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.04]" />
              )}
              <Icon className="relative h-4 w-4" />
              <span className="relative">{c.category}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.category}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {current.skills.map((s) => (
            <TiltCard key={s.name} max={4}>
              <div className="p-5">
                <h4 className="font-bold text-white">{s.name}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {s.desc}
                </p>
              </div>
            </TiltCard>
          ))}
        </motion.div>
      </AnimatePresence>
    </Reveal>
  );
};

export default ExperiencePage;
