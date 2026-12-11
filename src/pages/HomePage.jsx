import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, Building2, Utensils, Hammer, Box, Lamp, ArrowRight, ArrowLeft,
  MessageSquare, Layers, HardHat, CheckCircle2, Star, MessageCircle, X, Play
} from 'lucide-react';
import {
  HERO_SLIDES, PROCESS_STEPS, PROJECTS,
  REVIEWS, SITE_INFO, CLIENT_LOGOS
} from '../data/siteData';
import { ImageReveal, Reveal, SectionHeading } from '../components/MotionPrimitives';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import FaqSection from '../components/FaqSection';

const PROCESS_ICONS = [MessageSquare, Layers, HardHat, CheckCircle2];

const SERVICE_CARDS = [
  {
    title: 'Residential Design',
    desc: 'Homes, villas and apartments.',
    image: '/images/svc-living.jpg',
    icon: Home,
  },
  {
    title: 'Commercial Spaces',
    desc: 'Offices, retail and workspaces.',
    image: '/images/view-modern-office-1-scaled.jpg',
    icon: Building2,
  },
  {
    title: 'Modular Kitchens',
    desc: 'Functional and stylish kitchen spaces.',
    image: '/images/svc-modular-kitchen.jpg',
    icon: Utensils,
  },
  {
    title: 'Renovation & Makeover',
    desc: 'Revamp, respace and rejuvenate.',
    image: '/images/other-1.jpg',
    icon: Hammer,
  },
];

export default function HomePage({ setPage }) {
  const [slide, setSlide] = useState(0);
  const [projIdx, setProjIdx] = useState(0);
  const [revIdx, setRevIdx] = useState(0);
  const [revPaused, setRevPaused] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const id = setInterval(() => {
      setSlide((s) => (s + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (revPaused) return undefined;
    const id = setInterval(() => {
      setRevIdx((r) => (r + 1) % REVIEWS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [revPaused]);

  const go = (id) => {
    setPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredProjects = PROJECTS.slice(0, 6);
  const activeProject = featuredProjects[projIdx] || featuredProjects[0];
  const activeReview = REVIEWS[revIdx] || REVIEWS[0];

  return (
    <div>
      {/* ==================== 1. FULL-BLEED HERO WITH DARK LEFT FADE ==================== */}
      <section className="relative min-h-[86vh] flex items-center overflow-hidden bg-[#1b1915]">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={HERO_SLIDES[slide].image}
              alt={HERO_SLIDES[slide].title}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Left dark bronze scrim only — keeps right side of interior bright & clear */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#181611]/92 via-[#181611]/60 md:via-[#181611]/45 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-16 w-full">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#d8cfc0] mb-4"
            >
              CHENNAI &nbsp;/&nbsp; INTERIOR DESIGN &amp; RENOVATION
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.02] tracking-tight"
            >
              Spaces that <br />
              feel like{' '}
              <span className="italic text-[#e9c888] font-medium underline decoration-[#e9c888]/60 underline-offset-8">
                you.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mt-6 text-sm sm:text-base text-white/90 max-w-md leading-relaxed"
            >
              Thoughtful interiors. Timeless details. Designed for living.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => go('projects')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#e9c888] text-[#1c1917] text-xs font-bold tracking-[0.14em] uppercase hover:bg-[#f2d8a3] transition-all shadow-lg cursor-pointer"
              >
                Explore Our Work
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLightbox({ ...featuredProjects[1], playVideo: true })}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full border border-white/40 bg-black/25 backdrop-blur-sm text-white text-xs font-bold tracking-[0.14em] uppercase hover:bg-white hover:text-[#1c1917] transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Watch Showreel
              </button>
            </motion.div>

            {/* Bottom 3 Stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-12 grid grid-cols-3 max-w-md border-t border-white/20 pt-5"
            >
              {[
                { num: '200+', label: 'Projects Completed' },
                { num: '10+', label: 'Years of Experience' },
                { num: '100+', label: 'Happy Families' },
              ].map((st, idx) => (
                <div
                  key={st.label}
                  className={`${idx > 0 ? 'border-l border-white/20 pl-4 sm:pl-6' : 'pr-3'}`}
                >
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-white">{st.num}</div>
                  <div className="text-[11px] text-white/75 mt-0.5">{st.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== 2. 3-PART SPLIT ABOUT + PHOTO + OLIVE PANEL ==================== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#dfd8cc] bg-[#f6f1e9]">
        {/* Left: Marble/Linen Intro */}
        <Reveal className="lg:col-span-4 px-6 sm:px-10 py-14 lg:py-20 flex flex-col justify-center">
          <div className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#6e6a61] mb-3">
            ABOUT THE ARCHITOUCH
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1e201b] leading-[1.06]">
            Designing Better Living Spaces
          </h2>
          <p className="mt-4 text-sm text-[#5c5951] leading-relaxed">
            A Chennai-based design studio creating functional, beautiful and long-lasting spaces through end-to-end architectural, interior and renovation solutions.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={() => go('about')}
              className="inline-flex items-center gap-2.5 px-6 py-3 border border-[#1e201b]/35 text-[11px] font-bold tracking-[0.16em] uppercase text-[#1e201b] hover:bg-[#2c3322] hover:text-white hover:border-[#2c3322] transition-all cursor-pointer"
            >
              Know More About Us <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </Reveal>

        {/* Center: Architectural Photo with Curtain Reveal */}
        <div className="lg:col-span-4 p-4 lg:p-6 flex items-center justify-center bg-gradient-to-r from-[#f6f1e9] via-[#f6f1e9] to-[#2c3322]">
          <ImageReveal
            src="/images/about-1.jpg"
            alt="The Architouch Architecture & Interiors"
            className="w-full h-72 sm:h-96 rounded-3xl shadow-2xl border-4 border-white/80"
          />
        </div>

        {/* Right: Deep Olive-Green Pillars */}
        <div className="lg:col-span-4 bg-[#2c3322] text-white px-6 sm:px-10 py-14 lg:py-20 flex flex-col justify-center space-y-8">
          {[
            {
              icon: Box,
              title: 'Architecture',
              desc: 'Purposeful, climate-conscious and aesthetic design.',
            },
            {
              icon: Lamp,
              title: 'Interior Design',
              desc: 'Thoughtfully crafted interiors that blend comfort and style.',
            },
            {
              icon: Hammer,
              title: 'Renovation',
              desc: 'Transforming existing spaces into modern, efficient and inspiring homes.',
            },
          ].map((p, idx) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={idx * 0.08}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg border border-[#e9c888]/40 text-[#e9c888] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-white">{p.title}</h3>
                    <p className="text-xs sm:text-sm text-white/75 mt-1 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ==================== 3. OUR SERVICES (4 CARDS WITH FLOATING ICON BADGES) ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="End-to-end design solutions."
          />
          <button
            type="button"
            onClick={() => go('services')}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 border border-[#1e201b]/30 text-[11px] font-bold tracking-[0.16em] uppercase text-[#1e201b] hover:bg-[#2c3322] hover:text-white transition-all cursor-pointer"
          >
            View All Services <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICE_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={idx * 0.06}>
                <motion.div
                  whileHover={{ y: -6 }}
                  onClick={() => go('services')}
                  className="group relative rounded-xl overflow-hidden bg-white border border-[#dfd8cc] hover:border-[#434b34] transition-all cursor-pointer shadow-xs hover:shadow-lg flex flex-col h-full"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                  </div>
                  <div className="relative p-5 pt-7 flex items-center justify-between gap-3 flex-1">
                    <div className="absolute -top-5 left-4 z-20 w-10 h-10 rounded-lg bg-[#faf7f2] border border-[#dfd8cc] text-[#434b34] flex items-center justify-center shadow-md">
                      <Icon className="w-5 h-5 stroke-[1.6]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#1e201b]">{card.title}</h3>
                      <p className="text-xs text-[#5c5951] mt-0.5">{card.desc}</p>
                    </div>
                    <span className="w-8 h-8 rounded-full border border-[#d6cfc2] flex items-center justify-center text-[#434b34] group-hover:bg-[#434b34] group-hover:text-white transition-colors shrink-0">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ==================== 4. FEATURED PROJECTS: OUR RECENT WORKS (SPLIT CAROUSEL) ==================== */}
      <section className="border-y border-[#dfd8cc] bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Photo */}
          <div
            onClick={() => setLightbox({ ...activeProject, playVideo: false })}
            className="lg:col-span-7 relative min-h-[340px] sm:min-h-[420px] overflow-hidden cursor-pointer group"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeProject.id}
                src={activeProject.image}
                alt={activeProject.title}
                initial={{ opacity: 0.25, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.45 }}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </AnimatePresence>
            {activeProject.video && (
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setLightbox({ ...activeProject, playVideo: true }); }}
                className="absolute bottom-5 left-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 text-[#1e201b] text-xs font-bold shadow-lg hover:bg-[#434b34] hover:text-white transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Watch {activeProject.title} Video
              </button>
            )}
          </div>

          {/* Right Content & Carousel Controls */}
          <Reveal className="lg:col-span-5 px-6 sm:px-12 py-12 lg:py-16 flex flex-col justify-between bg-[#f6f1e9]">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#6e6a61] mb-3">
                FEATURED PROJECTS
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1e201b]">
                Our Recent Works
              </h2>
              <p className="mt-3 text-sm text-[#5c5951] leading-relaxed">
                <strong>{activeProject.title}</strong> — {activeProject.summary}
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => go('projects')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 border border-[#1e201b]/35 text-[11px] font-bold tracking-[0.16em] uppercase text-[#1e201b] hover:bg-[#2c3322] hover:text-white transition-all cursor-pointer"
                >
                  Explore Projects <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#dfd8cc] flex items-center justify-end gap-4">
              <span className="text-xs font-semibold text-[#5c5951] tracking-widest">
                0{projIdx + 1} / 0{featuredProjects.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setProjIdx((i) => (i - 1 + featuredProjects.length) % featuredProjects.length)}
                  aria-label="Previous project"
                  className="w-9 h-9 rounded-full border border-[#c7bfb0] flex items-center justify-center text-[#1e201b] hover:bg-[#2c3322] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setProjIdx((i) => (i + 1) % featuredProjects.length)}
                  aria-label="Next project"
                  className="w-9 h-9 rounded-full border border-[#c7bfb0] flex items-center justify-center text-[#1e201b] hover:bg-[#2c3322] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== 5. OUR PROCESS (ROW ON DESKTOP + TIMELINE ON MOBILE) ==================== */}
      <section id="process-section" className="bg-[#f6f1e9] py-20 border-b border-[#dfd8cc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="OUR PROCESS"
                title="A simple, transparent and collaborative journey."
              />
            </div>

            <div className="lg:col-span-8 relative">
              <div className="lg:hidden absolute left-[19px] top-6 bottom-6 w-[2px] bg-[#434b34]/35 pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {PROCESS_STEPS.map((st, idx) => {
                  const Icon = PROCESS_ICONS[idx] || CheckCircle2;
                  return (
                    <Reveal key={st.step} delay={idx * 0.08}>
                      <div className="relative pl-12 lg:pl-0">
                        <div className="lg:hidden absolute left-0 top-1 w-10 h-10 rounded-full bg-white border-2 border-[#434b34] text-[#434b34] font-serif text-sm font-bold flex items-center justify-center shadow-sm z-10">
                          {st.step}
                        </div>
                        <div className="p-5 lg:p-0 rounded-xl bg-white lg:bg-transparent border border-[#dfd8cc] lg:border-0">
                          <div className="w-10 h-10 rounded-full border border-[#c7bfb0] text-[#434b34] hidden lg:flex items-center justify-center mb-4">
                            <Icon className="w-4 h-4 stroke-[1.6]" />
                          </div>
                          <h3 className="font-serif text-xl font-semibold text-[#1e201b]">
                            {st.step}. {st.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#5c5951] leading-relaxed mt-1.5">
                            {st.desc}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. DARK OLIVE CLIENT TESTIMONIALS BANNER ==================== */}
      <section className="bg-[#262d1e] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5 lg:border-r lg:border-white/15 lg:pr-10">
            <div className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#d8cfc0] mb-2">
              CLIENT TESTIMONIALS
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
              What Our Clients Say
            </h2>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white text-[#1e201b] font-bold text-xs">
                G
              </span>
              <span className="font-bold">4.9 / 5</span>
              <span className="flex items-center gap-0.5 text-[#e9c888]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#e9c888]" />
                ))}
              </span>
              <span className="text-white/70 text-xs">| &nbsp;100+ Google Reviews</span>
            </div>
          </Reveal>

          <div
            onMouseEnter={() => setRevPaused(true)}
            onMouseLeave={() => setRevPaused(false)}
            className="lg:col-span-7 flex flex-col justify-between gap-6 overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.name}
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -28 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-start gap-4"
              >
                <span className="font-serif text-5xl text-[#e9c888] leading-none shrink-0">“</span>
                <div>
                  <p className="font-serif italic text-xl sm:text-2xl text-white/95 leading-relaxed">
                    {activeReview.text}
                  </p>
                  <div className="mt-4 text-xs font-semibold tracking-wider uppercase text-[#e9c888]">
                    — {activeReview.name}, Chennai ({activeReview.source})
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-2 justify-end">
              {REVIEWS.map((r, idx) => (
                <button
                  key={r.name}
                  type="button"
                  onClick={() => setRevIdx(idx)}
                  aria-label={`Review ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === revIdx ? 'w-8 bg-[#e9c888]' : 'w-3 bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6B. ALL 6 PROJECT WALKTHROUGH VIDEOS ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            eyebrow="OUR PROJECTS · VIDEO WALKTHROUGHS"
            title="Our Projects in Motion"
            subtitle="Explore all 6 executed spaces with their real site walkthrough videos — False Ceiling, Living Area, Bed Room, Corporate Office Cabin, Kitchen, and Kids Room."
          />
          <button
            type="button"
            onClick={() => go('projects')}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 border border-[#1e201b]/30 text-[11px] font-bold tracking-[0.16em] uppercase text-[#1e201b] hover:bg-[#2c3322] hover:text-white transition-all cursor-pointer"
          >
            All Projects <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.filter((p) => p.video).map((proj, idx) => (
            <Reveal key={`vid-${proj.id}`} delay={idx * 0.05}>
              <motion.div
                whileHover={{ y: -5 }}
                onClick={() => setLightbox({ ...proj, playVideo: true })}
                className="group rounded-xl overflow-hidden bg-white border border-[#dfd8cc] hover:border-[#434b34] cursor-pointer shadow-xs hover:shadow-lg transition-all"
              >
                <div className="relative aspect-video overflow-hidden bg-[#1c1917]">
                  <img
                    src={proj.image}
                    alt={`${proj.title} Video`}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-[#e9c888] text-[#1c1917] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#434b34]">
                      {proj.category} · Video
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#1e201b]">{proj.title}</h3>
                  </div>
                  <span className="text-xs font-bold text-[#434b34] group-hover:underline">Play →</span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ==================== 7. BEFORE & AFTER + CLIENTS + FAQS ==================== */}
      <BeforeAfterSlider />

      {/* All 6 Client Logos — Smooth Auto-Scrolling Marquee */}
      <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-[#ede6da] border border-[#dbd2c3] p-6 sm:p-8 overflow-hidden">
          <div className="text-center mb-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#434b34]">
              Our Clients
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1e201b] mt-1">
              Trusted by Leading Organizations &amp; Homeowners
            </h3>
          </div>
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-14 bg-gradient-to-r from-[#ede6da] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-14 bg-gradient-to-l from-[#ede6da] to-transparent z-10" />
            <div className="animate-archi-marquee gap-4 sm:gap-5 py-1">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((c, idx) => (
                <div
                  key={`${c.name}-${idx}`}
                  title={c.name}
                  className="bg-white border border-[#dfd8cc] rounded-lg px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-center h-20 w-40 sm:h-24 sm:w-56 shrink-0 shadow-xs hover:border-[#434b34] transition-colors"
                >
                  <img
                    src={c.image}
                    alt={c.name}
                    className="max-h-11 sm:max-h-14 max-w-full w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <FaqSection />

      {/* ==================== 8. LET'S CREATE YOUR DREAM SPACE CTA BAND ==================== */}
      <section className="bg-[#efe8dc] border-t border-[#dfd8cc] py-16">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1e201b]">
              Let’s Create Your Dream Space
            </h2>
            <p className="mt-2 text-sm text-[#5c5951]">
              Whether it’s a new home, a renovation or a complete interior makeover, The Architouch is here to bring your vision to life.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => go('contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2c3322] text-white text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#1e201b] transition-colors cursor-pointer"
            >
              Get a Free Quote <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white border border-[#1e201b]/30 text-[#1e201b] text-xs font-bold uppercase tracking-[0.15em] hover:border-[#434b34] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-700" /> Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full overflow-hidden bg-white border border-[#dfd8cc] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-[#1e201b] hover:bg-[#434b34] hover:text-white transition-colors shadow cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              {lightbox.playVideo && lightbox.video ? (
                <video
                  src={lightbox.video}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[68vh] bg-black"
                />
              ) : (
                <img src={lightbox.image} alt={lightbox.title} className="w-full max-h-[68vh] object-cover" />
              )}
              <div className="p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#434b34] font-semibold">
                    {lightbox.category}
                  </span>
                  <h3 className="font-serif text-3xl font-semibold text-[#1e201b] mt-1">{lightbox.title}</h3>
                  <p className="text-sm text-[#5c5951] mt-1">{lightbox.summary}</p>
                </div>
                {lightbox.video && (
                  <button
                    type="button"
                    onClick={() => setLightbox((l) => ({ ...l, playVideo: !l.playVideo }))}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#434b34] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#323826] cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    {lightbox.playVideo ? 'View Photo' : 'Play Project Video'}
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
