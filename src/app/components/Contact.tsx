"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  CheckCircle,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  User,
} from "lucide-react";
import { Github, Linkedin, Magnetic, Reveal, SectionHeading, TiltCard } from "./ui";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "cpkushwaha9833@gmail.com",
    link: "mailto:cpkushwaha9833@gmail.com",
    gradient: "from-[var(--c1)] to-[var(--c2)]",
    glow: "rgb(var(--c1-rgb)/0.28)",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Andheri, Mumbai, Maharashtra",
    link: "https://maps.app.goo.gl/6yduHGqRPj5yVke68",
    gradient: "from-[var(--c2)] to-[var(--c3)]",
    glow: "rgb(var(--c2-rgb)/0.28)",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 24 hours",
    link: "",
    gradient: "from-[var(--c3)] to-[var(--c1)]",
    glow: "rgb(var(--c3-rgb)/0.28)",
  },
];

const socialLinks = [
  { icon: Github, label: "GitHub", link: "https://github.com/cpkushwaha9833" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/chandraprakash-kushwaha-85b44b22b",
  },
];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.05] py-3 pl-12 pr-4 text-slate-100 placeholder-slate-500 outline-none transition-all focus:border-[rgb(var(--c2-rgb)/0.7)] focus:ring-2 focus:ring-[rgb(var(--c2-rgb)/0.2)]";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setIsSubmitted(false), 4000);
      } else {
        console.error("Failed to submit form");
        alert("Something went wrong. Please try again!");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Error connecting to the server.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="relative px-4 pb-10 pt-24 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          eyebrow="Contact"
          title="Let's Work Together"
          subtitle="Have a project, an opportunity, or just want to say hi? My inbox is always open."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Info column */}
          <div className="space-y-5 lg:col-span-2">
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              const body = (
                <TiltCard glow={info.glow} max={5}>
                  <div className="flex items-center gap-4 p-5">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${info.gradient} shadow-lg`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {info.label}
                      </p>
                      <p className="truncate text-slate-100">{info.value}</p>
                    </div>
                  </div>
                </TiltCard>
              );
              return (
                <Reveal key={info.label} delay={i * 0.08}>
                  {info.link ? (
                    <a
                      href={info.link}
                      target={info.link.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="block"
                    >
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </Reveal>
              );
            })}

            <Reveal delay={0.25}>
              <p className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wider text-slate-500">
                Find me online
              </p>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, label, link }) => (
                  <motion.a
                    key={label}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ y: -4, scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-slate-200 transition-colors hover:border-[rgb(var(--c2-rgb)/0.6)] hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <TiltCard glow="rgb(var(--c2-rgb)/0.18)" max={2}>
              <div className="p-7 sm:p-9">
                <h3 className="mb-6 flex items-center gap-3 text-2xl font-bold text-white">
                  <Send className="h-6 w-6 text-[color:var(--c2)]" />
                  Send a Message
                </h3>

                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center py-14 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 14 }}
                      >
                        <CheckCircle className="mb-4 h-20 w-20 text-emerald-400" />
                      </motion.div>
                      <h4 className="mb-2 text-2xl font-bold text-white">Message Sent!</h4>
                      <p className="text-slate-400">
                        Thanks for reaching out. I&apos;ll get back to you soon.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-5"
                    >
                      <div className="grid gap-5 md:grid-cols-2">
                        <div>
                          <label className="mb-2 block text-sm font-semibold text-slate-300">
                            Your Name
                          </label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                            <input
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                              }
                              placeholder="Chandraprakash"
                              className={inputClass}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="mb-2 block text-sm font-semibold text-slate-300">
                            Your Email
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                            <input
                              type="email"
                              required
                              value={formData.email}
                              onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                              }
                              placeholder="you@example.com"
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-300">
                          Subject
                        </label>
                        <div className="relative">
                          <MessageSquare className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                          <input
                            type="text"
                            required
                            value={formData.subject}
                            onChange={(e) =>
                              setFormData({ ...formData, subject: e.target.value })
                            }
                            placeholder="What's this about?"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-300">
                          Message
                        </label>
                        <textarea
                          required
                          rows={5}
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          placeholder="Tell me about your project or opportunity..."
                          className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-slate-100 placeholder-slate-500 outline-none transition-all focus:border-[rgb(var(--c2-rgb)/0.7)] focus:ring-2 focus:ring-[rgb(var(--c2-rgb)/0.2)]"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSending}
                        className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[var(--c1)] via-[var(--c2)] to-[var(--c3)] py-4 font-bold text-white shadow-[0_0_30px_rgb(var(--c2-rgb)/0.4)] transition-opacity disabled:opacity-60"
                      >
                        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                        <Send className="relative h-5 w-5" />
                        <span className="relative">
                          {isSending ? "Sending..." : "Send Message"}
                        </span>
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        {/* Footer */}
        <footer className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Chandraprakash Kushwaha. Built with Next.js, Three.js &amp; Framer Motion.
          </p>
          <Magnetic>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[var(--c1)] via-[var(--c2)] to-[var(--c3)] text-white shadow-[0_0_24px_rgb(var(--c2-rgb)/0.5)]"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          </Magnetic>
        </footer>
      </div>
    </section>
  );
};

export default ContactPage;
