/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Code,
  FileText,
  Ghost,
  Github,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MonitorPlay,
  Moon,
  Palette,
  Phone,
  Send,
  Sun,
  Video,
  X,
  Youtube,
  Zap,
} from "lucide-react";
import { LiquidCard } from "./components/LiquidCard";
import { OpticalIllusion } from "./components/OpticalIllusion";
import { SampleEditsSection } from "./components/SampleEditsSection";

const INSTAGRAM_URL = "https://www.instagram.com/me_nishant_edits/";
const RESUME_PDF_URL =
  "/assets/aistudio/Video_Editor_Resume_-_Nishant_Kumar_Gupta_8d91bbfc.pdf";

const Typewriter = ({ text, delay = 100 }: { text: string; delay?: number }) => {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentText((prevText) => prevText + text[currentIndex]);
        setCurrentIndex((prevIndex) => prevIndex + 1);
      }, delay);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, delay, text]);

  return (
    <span>
      {currentText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.85 }}
        className="inline-block w-[2px] h-[0.95em] bg-sky-500 ml-1 align-middle rounded-full"
      />
    </span>
  );
};

const navItems = ["About", "Education", "Editing", "Samples", "Contact"] as const;

const socialLinks = [
  { name: "Instagram", icon: Instagram, url: INSTAGRAM_URL },
  {
    name: "YouTube",
    icon: Youtube,
    url: "https://youtube.com/@me_nishant_gupta?si=MdHgJjLwlmG0gCvg",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/nishant-kumar-gupta-8a705a2a4",
  },
  { name: "GitHub", icon: Github, url: "https://github.com/nishant2561" },
];

const education = [
  {
    title: "BTech CSE",
    institution: "Galgotias University",
    period: "2023 - 2027",
    location: "Greater Noida, Uttar Pradesh",
    description:
      "Currently pursuing Bachelor of Technology in Computer Science Engineering with focus on multimedia technologies and digital content creation.",
  },
  {
    title: "Class 12",
    institution: "Lakshmeshwar Academy Sarisab, Pahi, Madhubani",
    period: "2023",
    location: "Madhubani, Bihar",
    description:
      "Completed higher secondary education with 61% marks, developing foundational skills in technology and creative subjects.",
  },
  {
    title: "Class 10",
    institution: "Gyan Bharti Public School Darbhanga",
    period: "2021",
    location: "Darbhanga, Bihar",
    description:
      "Completed secondary education with 69% marks, showing early interest in digital media and creative technologies.",
  },
];

const services = [
  {
    title: "Video Editing",
    description: "Expert in engaging social media reels to stunning cinematic videos.",
    icon: Video,
  },
  {
    title: "Color Grading",
    description: "Creating stunning visual moods and atmospheres.",
    icon: Palette,
  },
  {
    title: "Motion Graphics",
    description: "Dynamic animations and visual effects.",
    icon: Zap,
  },
  {
    title: "Cinematography",
    description: "Understanding of camera work and composition.",
    icon: Camera,
  },
];

const otherSoftware = ["CapCut", "Filmora", "Premiere Pro", "Alight Motion", "Canva"];
const technicalSkills = ["Python", "HTML", "CSS", "JavaScript"];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("Home");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isMessageOpen, setIsMessageOpen] = useState<boolean>(false);
  const [senderName, setSenderName] = useState<string>("");
  const [senderEmail, setSenderEmail] = useState<string>("");
  const [messageBody, setMessageBody] = useState<string>("");

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkMode]);

  useEffect(() => {
    const sectionIds = ["home", ...navItems.map((item) => item.toLowerCase())];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const matchedId = visible[0].target.id;
          const label = matchedId.charAt(0).toUpperCase() + matchedId.slice(1);
          setActiveSection(label);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMessageOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMessageOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMessageOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: string
  ) => {
    event.preventDefault();
    setActiveSection(item);
    setIsMobileMenuOpen(false);
    const target = document.getElementById(item.toLowerCase());
    if (target) {
      const offset = 88;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const handleMessageSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Video Editing Inquiry${senderName ? ` from ${senderName}` : ""}`
    );
    const body = encodeURIComponent(
      `Hi Nishant,\n\n${messageBody.trim() || "I would love to collaborate on a video edit."}\n\n— ${senderName.trim() || "Client"}${
        senderEmail.trim() ? ` (${senderEmail.trim()})` : ""
      }`
    );
    window.location.href = `mailto:ng5160750@gmail.com?subject=${subject}&body=${body}`;
    setIsMessageOpen(false);
    setSenderName("");
    setSenderEmail("");
    setMessageBody("");
  };

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-[#f5f7fb] transition-colors duration-300 selection:bg-sky-500/20">
      {/* Ambient Apple Liquid Glass Refraction Canvas */}
      <div
        className="liquid-canvas-sheen fixed inset-0 -z-10 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="ambient-orb-a absolute -top-36 -left-24 w-[34rem] h-[34rem] sm:w-[46rem] sm:h-[46rem] rounded-full bg-gradient-to-br from-sky-300/55 via-cyan-200/35 to-transparent dark:from-sky-500/28 dark:via-cyan-500/14 dark:to-transparent blur-[96px]" />
        <div className="ambient-orb-b absolute top-[24%] -right-32 w-[30rem] h-[30rem] sm:w-[44rem] sm:h-[44rem] rounded-full bg-gradient-to-tl from-indigo-300/45 via-sky-200/30 to-transparent dark:from-indigo-500/24 dark:via-sky-700/14 dark:to-transparent blur-[108px]" />
        <div className="ambient-orb-c absolute bottom-[8%] left-[12%] w-[28rem] h-[28rem] sm:w-[38rem] sm:h-[38rem] rounded-full bg-gradient-to-tr from-cyan-300/42 via-blue-200/25 to-transparent dark:from-cyan-600/20 dark:via-slate-800/22 dark:to-transparent blur-[104px]" />
      </div>

      {/* Floating Apple Liquid Glass Navigation Bar */}
      <header className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="glass-nav pointer-events-auto mx-auto max-w-5xl h-14 px-4 sm:px-5 rounded-full flex items-center justify-between gap-4 sm:gap-8"
        >
          <a
            href="#home"
            onClick={(event) => handleNavClick(event, "Home")}
            className="flex items-center gap-2 font-extrabold text-sky-600 dark:text-sky-400 text-base sm:text-lg tracking-[0.18em] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-full px-1"
          >
            <motion.span
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="inline-flex"
            >
              <Ghost size={20} className="fill-sky-600 dark:fill-sky-400" />
            </motion.span>
            EDITOR
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item;
              return (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(event) => handleNavClick(event, item)}
                  className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    isActive
                      ? "text-slate-900 dark:text-white font-semibold"
                      : "text-slate-600 dark:text-zinc-300/80 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="glass-pill absolute inset-0 rounded-full -z-10"
                    />
                  )}
                  {item}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsDarkMode((prev) => !prev)}
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="glass-track relative flex items-center w-14 h-8 rounded-full p-1 transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <motion.span
                animate={{ x: isDarkMode ? 24 : 0 }}
                transition={{ type: "spring", stiffness: 520, damping: 32 }}
                className={`absolute w-6 h-6 rounded-full flex items-center justify-center shadow-md ${
                  isDarkMode
                    ? "bg-gradient-to-b from-sky-400 to-sky-600 text-white ring-1 ring-white/30"
                    : "bg-gradient-to-b from-white to-slate-100 text-slate-700 ring-1 ring-slate-900/5"
                }`}
              >
                {isDarkMode ? <Moon size={12} className="fill-white" /> : <Sun size={12} />}
              </motion.span>
              <span className="flex justify-between w-full px-1.5 pointer-events-none">
                <Sun
                  size={11}
                  className={`transition-opacity duration-300 ${
                    isDarkMode ? "text-zinc-500 opacity-100" : "opacity-0"
                  }`}
                />
                <Moon
                  size={11}
                  className={`transition-opacity duration-300 ${
                    isDarkMode ? "opacity-0" : "text-slate-400 opacity-100"
                  }`}
                />
              </span>
            </button>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="md:hidden h-9 w-9 rounded-full glass-tile flex items-center justify-center text-slate-800 dark:text-zinc-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile Liquid Glass Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="glass-nav pointer-events-auto md:hidden mx-auto max-w-5xl mt-2.5 p-3 rounded-[1.75rem]"
            >
              <div className="flex flex-col gap-1">
                {["Home", ...navItems].map((item) => {
                  const isActive = activeSection === item;
                  return (
                    <a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      onClick={(event) => handleNavClick(event, item)}
                      className={`px-4 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-sky-600/12 text-sky-700 dark:bg-sky-400/18 dark:text-sky-300 ring-1 ring-sky-500/15"
                          : "text-slate-700 dark:text-zinc-200 hover:bg-slate-900/5 dark:hover:bg-white/6"
                      }`}
                    >
                      {item}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Home / Hero Section */}
        <section
          id="home"
          className="relative min-h-[100svh] flex items-center px-6 pt-28 pb-16 overflow-hidden"
        >
          <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="lg:col-span-7 text-left space-y-6"
            >
              <div className="text-xl sm:text-2xl font-medium text-slate-600 dark:text-zinc-300 h-9">
                <Typewriter text="Hello, I'm" delay={110} />
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] font-extrabold tracking-tight leading-[1.02] text-slate-900 dark:text-white text-balance">
                Nishant Kumar{" "}
                <span className="bg-gradient-to-r from-sky-600 via-blue-500 to-cyan-500 dark:from-sky-300 dark:via-sky-400 dark:to-cyan-300 bg-clip-text text-transparent">
                  Gupta
                </span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-zinc-300/90 max-w-xl leading-relaxed">
                Editor specializing in high-energy reels, cinematic YouTube content, and impactful brand promotions. Skilled in crafting all types of reel videos that captivate and engage.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-accent inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                >
                  <FileText size={17} />
                  Resume
                  <ArrowUpRight size={15} />
                </a>
              </div>

              <div className="flex items-center gap-3 pt-6">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 420, damping: 24 }}
                      className="glass-tile h-11 w-11 rounded-full flex items-center justify-center text-slate-700 dark:text-zinc-200 hover:text-sky-600 dark:hover:text-sky-400"
                    >
                      <Icon size={19} strokeWidth={1.75} />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            {/* Morphing Apple Liquid Glass Optical Illusion (visible on all devices) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex justify-center items-center mt-4 lg:mt-0"
            >
              <OpticalIllusion />
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 md:py-32 px-6">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={stagger}
              className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start"
            >
              <motion.div variants={fadeUp} className="lg:col-span-6 space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
                    My Journey
                  </h2>
                  <div className="border-dotted border border-sky-500 dark:border-sky-400 w-[201px] rounded-[2px] h-1" />
                </div>

                <p className="text-base md:text-lg leading-relaxed text-slate-600 dark:text-zinc-300/90 max-w-xl">
                  I'm a passionate video editor with over 3 years of experience in turning raw footage into compelling stories. My expertise covers a wide range of styles, from high-energy velocity edits and engaging social media reels to stunning cinematic videos.
                </p>

                <LiquidCard
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="rounded-[2rem] p-7 flex items-center gap-5 max-w-md"
                >
                  <div className="h-14 w-14 rounded-2xl glass-tile flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                    <CheckCircle2 size={26} />
                  </div>
                  <div>
                    <p className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white font-mono-tabular">
                      100+
                    </p>
                    <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                      Projects completed across reels and YouTube
                    </p>
                  </div>
                </LiquidCard>
              </motion.div>

              <motion.div variants={fadeUp} className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
                {services.map((service) => {
                  const Icon = service.icon;
                  return (
                    <LiquidCard
                      key={service.title}
                      whileHover={{ y: -8 }}
                      transition={{ type: "spring", stiffness: 320, damping: 22 }}
                      className="rounded-[1.85rem] p-6 space-y-4"
                    >
                      <div className="h-11 w-11 rounded-2xl glass-tile flex items-center justify-center text-sky-600 dark:text-sky-400">
                        <Icon size={20} />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {service.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </LiquidCard>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-24 md:py-32 px-6">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              className="text-center mb-14 space-y-3"
            >
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
                Education
              </h2>
              <p className="text-base md:text-lg text-slate-600 dark:text-zinc-400 max-w-xl mx-auto">
                A strong foundation in computer science, film theory, and multimedia technologies.
              </p>
            </motion.div>

            <div className="space-y-5">
              {education.map((item) => (
                <LiquidCard
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  viewport={{ once: true, margin: "-40px" }}
                  variants={fadeUp}
                  className="rounded-[2rem] p-7 md:p-8"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm font-semibold text-sky-600 dark:text-sky-400 mt-0.5">
                        {item.institution}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-zinc-400 font-mono-tabular whitespace-nowrap shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400 mb-4">
                    <MapPin size={13} />
                    <span>{item.location}</span>
                  </div>

                  <p className="text-sm md:text-base text-slate-600 dark:text-zinc-300/90 leading-relaxed">
                    {item.description}
                  </p>
                </LiquidCard>
              ))}
            </div>
          </div>
        </section>

        {/* Editing & Skills Section */}
        <section id="editing" className="py-24 md:py-32 px-6">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              className="text-center mb-14 space-y-3"
            >
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
                Editing & Skills
              </h2>
              <p className="text-base md:text-lg text-slate-600 dark:text-zinc-400 max-w-2xl mx-auto">
                My technical toolkit and the software I use to bring stories to life.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-12 gap-6 items-stretch">
              {/* Primary Editor Card — After Effects 2025 */}
              <LiquidCard
                initial="hidden"
                whileInView="visible"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                className="md:col-span-12 lg:col-span-6 rounded-[2.25rem] p-8 md:p-10 flex flex-col justify-between gap-8"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl glass-tile flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                    <MonitorPlay size={28} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Primary Editor
                    </h3>
                    <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
                      Currently Using
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    After Effects 2025
                  </h4>
                  <p className="text-base text-slate-600 dark:text-zinc-300/90 leading-relaxed">
                    My main powerhouse for complex motion graphics, visual effects, and high-end cinematic editing. I leverage its latest 2025 toolset for all my primary projects.
                  </p>
                </div>
              </LiquidCard>

              {/* Other Editing Software */}
              <LiquidCard
                initial="hidden"
                whileInView="visible"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                className="md:col-span-6 lg:col-span-3 rounded-[2.25rem] p-7 md:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 text-sky-600 dark:text-sky-400">
                    <Layers size={20} />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Other Software
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-zinc-400">
                    5 additional tools in my editing stack:
                  </p>
                </div>

                <ul className="divide-y divide-slate-900/8 dark:divide-white/10">
                  {otherSoftware.map((software) => (
                    <li
                      key={software}
                      className="py-2.5 text-sm font-medium text-slate-800 dark:text-zinc-200 flex items-center justify-between"
                    >
                      <span>{software}</span>
                      <span className="text-xs text-slate-500 dark:text-zinc-400">Proficient</span>
                    </li>
                  ))}
                </ul>
              </LiquidCard>

              {/* Technical Skills */}
              <LiquidCard
                initial="hidden"
                whileInView="visible"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                className="md:col-span-6 lg:col-span-3 rounded-[2.25rem] p-7 md:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 text-sky-600 dark:text-sky-400">
                    <Code size={20} />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Technical Skills
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-zinc-400">
                    Programming and web foundations:
                  </p>
                </div>

                <ul className="divide-y divide-slate-900/8 dark:divide-white/10">
                  {technicalSkills.map((skill) => (
                    <li
                      key={skill}
                      className="py-2.5 text-sm font-medium text-slate-800 dark:text-zinc-200 flex items-center justify-between"
                    >
                      <span>{skill}</span>
                      <span className="text-xs text-slate-500 dark:text-zinc-400 font-mono-tabular">
                        Code
                      </span>
                    </li>
                  ))}
                </ul>
              </LiquidCard>
            </div>
          </div>
        </section>

        {/* Live Instagram Sample Edits Section */}
        <SampleEditsSection />

        {/* Contact Section */}
        <section id="contact" className="py-24 md:py-32 px-6">
          <div className="mx-auto max-w-6xl">
            <LiquidCard
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              className="rounded-[2.5rem] p-8 sm:p-10 md:p-14 grid lg:grid-cols-12 gap-12 items-center"
            >
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-4">
                  <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white text-balance">
                    Let's create something{" "}
                    <span className="bg-gradient-to-r from-sky-600 via-blue-500 to-cyan-500 dark:from-sky-300 dark:via-sky-400 dark:to-cyan-300 bg-clip-text text-transparent">
                      great.
                    </span>
                  </h2>
                  <p className="text-base md:text-lg text-slate-600 dark:text-zinc-300/90 max-w-lg leading-relaxed">
                    Open to freelance reels, cinematic YouTube edits, and brand collaborations. Reach out directly anytime.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <a
                    href="mailto:ng5160750@gmail.com"
                    className="glass-tile rounded-2xl p-5 flex items-center gap-4 group hover:-translate-y-0.5"
                  >
                    <div className="h-11 w-11 rounded-xl bg-sky-600/12 dark:bg-sky-400/18 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0 ring-1 ring-sky-500/15">
                      <Mail size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                        Email
                      </p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                        ng5160750@gmail.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="tel:8252376075"
                    className="glass-tile rounded-2xl p-5 flex items-center gap-4 group hover:-translate-y-0.5"
                  >
                    <div className="h-11 w-11 rounded-xl bg-sky-600/12 dark:bg-sky-400/18 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0 ring-1 ring-sky-500/15">
                      <Phone size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                        Call
                      </p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white font-mono-tabular group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                        8252376075
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Quick Connect
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -4 }}
                        transition={{ type: "spring", stiffness: 420, damping: 24 }}
                        className="glass-tile rounded-2xl p-4 flex items-center justify-center gap-2.5 text-sm font-semibold text-slate-800 dark:text-zinc-100 hover:text-sky-600 dark:hover:text-sky-400"
                      >
                        <Icon size={18} />
                        <span>{social.name}</span>
                      </motion.a>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => setIsMessageOpen(true)}
                  className="glass-accent w-full py-4 rounded-full text-sm font-semibold hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={16} />
                  Send a Message
                </button>
              </div>
            </LiquidCard>
          </div>
        </section>
      </main>

      <footer className="py-10 px-6 border-t border-slate-900/8 dark:border-white/10">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-zinc-400">
          <p>© {new Date().getFullYear()} Nishant Kumar Gupta</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors inline-flex items-center gap-1"
          >
            @me_nishant_edits
            <ArrowUpRight size={13} />
          </a>
        </div>
      </footer>

      {/* Liquid Glass Message Composer Modal */}
      <AnimatePresence>
        {isMessageOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMessageOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/45 dark:bg-black/65 backdrop-blur-xl flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Send a message"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="glass-nav w-full max-w-md rounded-[2.25rem] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Send a Message
                </h3>
                <button
                  type="button"
                  onClick={() => setIsMessageOpen(false)}
                  aria-label="Close message dialog"
                  className="h-9 w-9 rounded-full glass-tile flex items-center justify-center text-slate-600 dark:text-zinc-300 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleMessageSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="sender-name"
                    className="block text-xs font-medium text-slate-600 dark:text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="sender-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(event) => setSenderName(event.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-2xl px-4 py-3 text-sm glass-track text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="sender-email"
                    className="block text-xs font-medium text-slate-600 dark:text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="sender-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(event) => setSenderEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl px-4 py-3 text-sm glass-track text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="sender-message"
                    className="block text-xs font-medium text-slate-600 dark:text-zinc-300"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="sender-message"
                    rows={4}
                    required
                    value={messageBody}
                    onChange={(event) => setMessageBody(event.target.value)}
                    placeholder="Tell me about your reel, YouTube video, or promo..."
                    className="w-full rounded-2xl px-4 py-3 text-sm glass-track text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="glass-accent w-full py-3.5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={15} />
                  Open in Email App
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
