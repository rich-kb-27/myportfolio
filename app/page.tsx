"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, Variants } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Globe,
  Layers,
  Send,
  ShieldCheck,
  Smartphone,
  TrendingUp,
} from "lucide-react";

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardStagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardItem: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Word-by-Word Hero Heading
 */
function WordByWordHeading({
  text,
  highlightWords = [],
  startDelay = 0.15,
  wordStep = 0.13,
}: {
  text: string;
  highlightWords?: string[];
  startDelay?: number;
  wordStep?: number;
}) {
  const words = text.split(" ");

  return (
    <span className="inline-flex flex-wrap gap-x-[0.28em] gap-y-2">
      {words.map((word, index) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9’']/g, "");
        const isHighlighted = highlightWords.includes(cleanWord);

        return (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 30, filter: "blur(8px)", scale: 0.94 }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            transition={{
              duration: 0.55,
              delay: startDelay + index * wordStep,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`inline-block will-change-transform ${
              isHighlighted ? "text-blue-600" : "text-slate-950"
            }`}
          >
            {word}
          </motion.span>
        );
      })}
    </span>
  );
}

/**
 * Scroll-Triggered Word Reveal
 */
function ScrollWordReveal({
  text,
  highlightWords = [],
  delay = 0,
}: {
  text: string;
  highlightWords?: string[];
  delay?: number;
}) {
  const words = text.split(" ");

  return (
    <span className="inline-flex flex-wrap gap-x-[0.28em] gap-y-1">
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9’']/g, "");
        const isHighlighted = highlightWords.includes(cleanWord);
        return (
          <motion.span
            key={idx}
            initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.45,
              delay: delay + idx * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`inline-block ${isHighlighted ? "text-blue-600" : ""}`}
          >
            {word}
          </motion.span>
        );
      })}
    </span>
  );
}

/**
 * Reusable Animated Image Slideshow
 * Automatically cycles through images with pause-on-hover, arrows, and dot controls.
 */
function PhotoSlideshow({
  images,
  altPrefix,
  aspectClass = "aspect-16/10",
  intervalMs = 4200,
}: {
  images: string[];
  altPrefix: string;
  aspectClass?: string;
  intervalMs?: number;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [paused, images.length, intervalMs]);

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`group/slide relative w-full overflow-hidden bg-slate-100 ${aspectClass}`}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={images[index]}
          src={images[index]}
          alt={`${altPrefix} ${index + 1}`}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Slide Counter Pill */}
      <div className="absolute top-3 right-3 rounded-full bg-slate-950/65 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white backdrop-blur-md">
        {index + 1} / {images.length}
      </div>

      {/* Left / Right Controls */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="absolute top-1/2 left-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-900 opacity-0 shadow-md backdrop-blur-sm transition hover:bg-blue-600 hover:text-white group-hover/slide:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute top-1/2 right-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-900 opacity-0 shadow-md backdrop-blur-sm transition hover:bg-blue-600 hover:text-white group-hover/slide:opacity-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Bottom Dots */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slate-950/45 px-2.5 py-1.5 backdrop-blur-md">
            {images.map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex(dotIdx);
                }}
                aria-label={`Go to slide ${dotIdx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  dotIdx === index
                    ? "w-5 bg-blue-500"
                    : "w-1.5 bg-white/70 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ModernBluePortfolio() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [sent, setSent] = useState(false);

  // Easily adjust the number of photos in any slideshow right here
  const VENUE_SLIDES = {
    zicta: ["/photos/zicta1.jpg", "/photos/zicta2.jpg", "/photos/zicta3.jpg"],
    bongohive: [
      "/photos/bongohive1.jpg",
      "/photos/bongohive2.jpg",
      "/photos/bongohive3.jpg",
    ],
    conference: ["/photos/conference1.jpg", "/photos/conference2.jpg"],
  };

  const projects = [
    {
      id: "kadobipay",
      category: "fintech",
      label: "Fintech",
      title: "KadobiPay",
      tagline: "Cross-wallet payments & institutional collections under one ID.",
      badge: "Live Prototype & Sandbox",
      icon: Globe,
      images: [
        "/photos/kadobipay1.jpg",
        "/photos/kadobipay2.jpg",
        "/photos/kadobipay3.jpg",
      ],
    },
    {
      id: "icare",
      category: "health",
      label: "Healthcare",
      title: "iCare Health Platform",
      tagline:
        "Telemedicine, clinic check-ins, digital prescriptions & medical marketplace.",
      badge: "ZICTA Cohort • LPHO",
      icon: Smartphone,
      images: [
        "/photos/icare1.jpg",
        "/photos/icare2.jpg",
        "/photos/icare3.jpg",
      ],
    },
    {
      id: "mypharmacy",
      category: "retail",
      label: "Retail POS",
      title: "MyPharmacy POS",
      tagline:
        "Offline-first pharmacy sales & inventory engine built for 100% uptime.",
      badge: "Piloted in Pharmacies",
      icon: Cpu,
      images: [
        "/photos/mypharmacy1.jpg",
        "/photos/mypharmacy2.jpg",
        "/photos/mypharmacy3.jpg",
      ],
    },
    {
      id: "regulatory",
      category: "enterprise",
      label: "Enterprise",
      title: "National Financial & Tax Rails",
      tagline:
        "Lead engineering integrating commercial workflows with central banking & tax systems.",
      badge: "Lead Systems Role",
      icon: ShieldCheck,
      images: [],
    },
    {
      id: "meekays",
      category: "retail",
      label: "Commerce",
      title: "Meekays Ordering Platform",
      tagline:
        "Commercial restaurant web ordering & live admin operations dashboard.",
      badge: "Live in Production",
      icon: TrendingUp,
      images: [],
    },
    {
      id: "myschool",
      category: "enterprise",
      label: "EdTech",
      title: "MySchool Management",
      tagline:
        "Unified multi-role mobile ecosystem for students, teachers & school admins.",
      badge: "Full-Stack MVP",
      icon: Layers,
      images: [],
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* Architectural Grid + Blue Glow */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] bg-size-[24px_24px] opacity-60" />
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-130 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.10),transparent_70%)]" />

      {/* Minimal Floating Navbar */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="group flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-md shadow-blue-600/25 transition-transform group-hover:scale-105">
              TK
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-extrabold tracking-tight text-slate-950">
                Tando Kadobi
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-600">
                KadobiTech
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#work" className="transition hover:text-blue-600">
              Products
            </a>
            <a href="#presentations" className="transition hover:text-blue-600">
              Presentations
            </a>
            <a href="#growth" className="transition hover:text-blue-600">
              Impact
            </a>
            <a
              href="#contact"
              className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Work With Me
            </a>
          </nav>
        </div>
      </motion.header>

      <main className="mx-auto max-w-6xl px-6">
        {/* 1. WORD-BY-WORD HERO + PROFILE PHOTO */}
        <section className="grid min-h-[90vh] items-center gap-12 py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-[4.25rem] lg:leading-[1.07]">
              <WordByWordHeading
                text="I turn bold ideas into finished products in people’s hands."
                highlightWords={["finished", "products", "hands"]}
                startDelay={0.15}
                wordStep={0.13}
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 1.75, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg"
            >
              Tando Kadobi — Helping businesses grow through smart technology initiatives.
            </motion.p>

            {/* Animated "See My Work" Arrow CTA */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-3.5 rounded-full bg-blue-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30"
              >
                <span>See My Work</span>
                <motion.span
                  animate={{ y: [0, 5, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.35,
                    ease: "easeInOut",
                  }}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20"
                >
                  <ArrowDown className="h-4 w-4 text-white" />
                </motion.span>
              </a>

              <a
                href="#presentations"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 text-base font-semibold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700"
              >
                In the Room
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Profile Portrait Card (/photos/profile.jpg) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-3 shadow-xl shadow-slate-900/5"
            >
              <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src="/photos/profile1.jpg"
                  alt="Tando Kadobi"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-slate-950/80 via-slate-950/30 to-transparent p-6 text-white">
                  <span className="inline-block rounded-full bg-blue-600 px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                    Systems Architect
                  </span>
                  <p className="mt-2 text-lg font-bold">Tando Kadobi</p>
                  <p className="text-xs text-slate-200">
                    Founder, KadobiTech • Lusaka, Zambia
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* 2. PRODUCT SHOWCASE WITH SLIDESHOWS (KADOBIPAY, ICARE, MYPHARMACY) */}
        <section id="work" className="py-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                <ScrollWordReveal text="Shipped CV & Products" />
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                <ScrollWordReveal
                  text="Built & Put Into People’s Hands"
                  highlightWords={["People’s", "Hands"]}
                  delay={0.15}
                />
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All" },
                { id: "fintech", label: "Fintech" },
                { id: "health", label: "Healthcare" },
                { id: "retail", label: "Retail & POS" },
                { id: "enterprise", label: "Enterprise" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    activeFilter === tab.id
                      ? "bg-blue-600 text-white shadow-sm shadow-blue-600/25"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            layout
            variants={cardStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project) => {
              const Icon = project.icon;
              const hasSlides = project.images.length > 0;

              return (
                <motion.div
                  layout
                  key={project.id}
                  variants={cardItem}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-shadow hover:border-blue-300 hover:shadow-xl hover:shadow-blue-600/5"
                >
                  <div>
                    {/* Product Screenshot Slideshow if images exist */}
                    {hasSlides ? (
                      <PhotoSlideshow
                        images={project.images}
                        altPrefix={project.title}
                        aspectClass="aspect-16/10"
                        intervalMs={4000}
                      />
                    ) : (
                      <div className="flex aspect-16/10 items-center justify-between bg-linear-to-br from-blue-50 via-slate-50 to-white p-7">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-600/20">
                          <Icon className="h-7 w-7" />
                        </div>
                        <span className="rounded-full border border-blue-100 bg-white px-3 py-1 text-[11px] font-bold text-blue-700">
                          {project.label}
                        </span>
                      </div>
                    )}

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-slate-950">
                          {project.title}
                        </h3>
                        {hasSlides && (
                          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                            {project.label}
                          </span>
                        )}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {project.badge}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600" />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* 3. PRESENTATIONS & CORPORATE GALLERY (ZICTA, BONGOHIVE, CONFERENCE) */}
        <section id="presentations" className="py-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                <ScrollWordReveal text="Visual Proof • On Stage & In the Room" />
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                <ScrollWordReveal
                  text="Presenting & Building in Public"
                  highlightWords={["Presenting", "Public"]}
                  delay={0.15}
                />
              </h2>
            </div>
            <p className="max-w-sm text-sm font-medium text-slate-500">
              Live product pitches, accelerator cohorts, and executive sessions.
            </p>
          </div>

          {/* Two Primary Venue Slideshows: ZICTA & BongoHive */}
          <motion.div
            variants={cardStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10 grid gap-8 md:grid-cols-2"
          >
            {/* ZICTA Slideshow */}
            <motion.div
              variants={cardItem}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
            >
              <PhotoSlideshow
                images={VENUE_SLIDES.zicta}
                altPrefix="Presenting at ZICTA"
                aspectClass="aspect-16/10"
                intervalMs={4200}
              />
              <div className="border-t border-slate-200/80 bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    ZICTA ICT Innovation Programme
                  </span>
                  <Camera className="h-4 w-4 text-slate-400" />
                </div>
                <h3 className="mt-1.5 text-lg font-bold text-slate-950">
                  Live Product Demo & National Cohort Pitch
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Presenting healthcare and digital infrastructure to industry evaluators.
                </p>
              </div>
            </motion.div>

            {/* BongoHive Slideshow */}
            <motion.div
              variants={cardItem}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
            >
              <PhotoSlideshow
                images={VENUE_SLIDES.bongohive}
                altPrefix="Presenting at BongoHive"
                aspectClass="aspect-16/10"
                intervalMs={4600}
              />
              <div className="border-t border-slate-200/80 bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    BongoHive • Hive Coworking
                  </span>
                  <Camera className="h-4 w-4 text-slate-400" />
                </div>
                <h3 className="mt-1.5 text-lg font-bold text-slate-950">
                  Venture Architecture & Accelerator Sessions
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Collaborating with founders, mentors, and fintech advisors in Lusaka.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Conference / Corporate Wide Feature Card */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="grid items-center md:grid-cols-12">
              <div className="md:col-span-7">
                <PhotoSlideshow
                  images={VENUE_SLIDES.conference}
                  altPrefix="Conference & Corporate"
                  aspectClass="aspect-video"
                  intervalMs={5000}
                />
              </div>
              <div className="p-8 md:col-span-5">
                <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                  Corporate & Industry Forums
                </span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950">
                  Bridging Engineering & Commercial Strategy
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Engaging executives, financial institutions, and ecosystem builders to turn ambitious initiatives into deployed systems.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 4. HOW I HELP BUSINESSES GROW */}
        <section id="growth" className="py-12">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="rounded-3xl bg-blue-600 p-8 text-white shadow-xl shadow-blue-600/20 sm:p-12"
          >
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-200">
                Business Growth Through Technology
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Idea → Product → Customers
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Productize Your Idea",
                  desc: "Rapidly architect and build clean web & mobile platforms ready for real users.",
                },
                {
                  step: "02",
                  title: "Automate Operations",
                  desc: "Replace slow manual workflows with reliable payments, POS, and cloud sync.",
                },
                {
                  step: "03",
                  title: "Scale With Confidence",
                  desc: "Deploy resilient infrastructure built for commercial growth and compliance.",
                },
              ].map((item) => (
                <motion.div
                  key={item.step}
                  whileHover={{ scale: 1.02 }}
                  className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm"
                >
                  <span className="font-mono text-xs font-bold text-blue-200">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-blue-100">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 5. CLEAN CONTACT SECTION */}
        <section id="contact" className="py-20">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-12 rounded-3xl border border-slate-200 bg-slate-50/80 p-8 backdrop-blur-sm sm:p-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Let’s Build
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
                <ScrollWordReveal text="Ready to Launch Your Next Initiative?" />
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Reach out for product development, business automation, or strategic partnerships.
              </p>

              <div className="mt-8 space-y-3 text-sm font-medium text-slate-700">
                <div className="flex items-center gap-2.5">
                  <Building2 className="h-4 w-4 text-blue-600" />
                  <span>KadobiTech • Lusaka, Zambia</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center rounded-2xl bg-white p-10 text-center shadow-sm"
                >
                  <CheckCircle2 className="h-12 w-12 text-blue-600" />
                  <h3 className="mt-3 text-xl font-bold text-slate-950">
                    Message Sent
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    I’ll review your note and get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-5 text-xs font-bold text-blue-600 hover:underline"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-4 rounded-2xl bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Business / Organization"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell me what you want to build or grow..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition hover:bg-blue-700"
                  >
                    Send Message
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs font-medium text-slate-500 sm:flex-row">
          <p>© 2026 Tando Kadobi • KadobiTech</p>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-blue-600">
              LinkedIn
            </a>
            <a href="#" className="transition hover:text-blue-600">
              GitHub
            </a>
            <a href="#" className="transition hover:text-blue-600">
              X
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}