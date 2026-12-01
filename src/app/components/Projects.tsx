"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ExternalLink,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Shirt,
} from "lucide-react";
import { Chip, Github, Magnetic, Reveal, SectionHeading, TiltCard } from "./ui";

const projects = [
  {
    title: "NestJs Ecommerce",
    description:
      "Developed a scalable E-commerce backend using NestJS, Prisma ORM, and a relational database, following modular architecture and REST API best practices.",
    image: "/Images/ecommerce.jpg",
    tech: ["NodeJs", "Nestjs", "Prisma", "PostgreSql", "Swagger"],
    gradient: "from-[var(--c1)] to-[var(--c2)]",
    glow: "rgb(var(--c3-rgb)/0.3)",
    github: "https://github.com/cpkushwaha9833/NodeJs-NestJs-ecommerce-backend",
    live: "",
    icon: ShoppingBag,
  },
  {
    title: "ChatApp",
    description:
      "Developed a real-time chat application backend using Node.js, Express.js, MySQL, and Firebase Firestore, supporting user management, 1:1 chats, and group conversations.",
    image: "/Images/chatapp.jpg",
    tech: ["NodeJs", "Express.Js", "TypeScript", "Firestore", "MySql"],
    gradient: "from-[var(--c2)] to-[var(--c3)]",
    glow: "rgb(var(--c2-rgb)/0.3)",
    github: "https://github.com/cpkushwaha9833/chat_app_backend",
    live: "",
    icon: Shirt,
  },
  {
    title: "YcSocial",
    description:
      "Developed an Instagram-inspired social media web application that allows users to interact through posts, profiles, and social networking features.",
    image: "/Images/instaclone.jpg",
    tech: ["PHP", "JavaScript", "MySql", "CSS", "HTML"],
    gradient: "from-[var(--c3)] to-[var(--c1)]",
    glow: "rgb(var(--c3-rgb)/0.3)",
    github: "https://github.com/cpkushwaha9833/instagram_web_clone",
    live: "",
    icon: Sparkles,
  },
  {
    title: "Forum Thread",
    description:
      "Developed a discussion forum web application that allows users to create discussion threads and participate in topic-based conversations.",
    image: "/Images/forum.jpg",
    tech: ["PHP", "MySql"],
    gradient: "from-[var(--c1)] to-[var(--c2)]",
    glow: "rgb(var(--c1-rgb)/0.3)",
    github: "https://github.com/cpkushwaha9833/forum_threads",
    live: "",
    icon: MessageCircle,
  },
];

type Project = (typeof projects)[number];

const ProjectCard = ({ project }: { project: Project }) => {
  const Icon = project.icon;
  return (
    <TiltCard glow={project.glow} max={5}>
      <div className="flex h-full flex-col">
        {/* Image */}
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[rgb(var(--bg-rgb)/0.3)] to-transparent" />
          <div
            className={`absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${project.gradient} shadow-lg`}
          >
            <Icon className="h-5 w-5 text-white" />
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-2xl font-bold text-white">{project.title}</h3>
          <p className="mt-3 flex-1 leading-relaxed text-slate-400">
            {project.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              <Github className="h-4 w-4" /> Code
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${project.gradient} px-5 py-2.5 text-sm font-semibold text-white`}
              >
                <ExternalLink className="h-4 w-4" /> Live
              </a>
            )}
          </div>
        </div>
      </div>
    </TiltCard>
  );
};

const ProjectsPage = () => {
  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="My Projects"
          subtitle="A few things I've built while learning and exploring new stacks."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.1}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <Magnetic>
            <a
              href="https://github.com/cpkushwaha9833?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[var(--c1)] via-[var(--c2)] to-[var(--c3)] px-8 py-4 text-lg font-bold text-white shadow-[0_0_35px_rgb(var(--c2-rgb)/0.45)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Github className="relative h-5 w-5" />
              <span className="relative">View More on GitHub</span>
              <motion.span
                className="relative"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ExternalLink className="h-5 w-5" />
              </motion.span>
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
};

export default ProjectsPage;
