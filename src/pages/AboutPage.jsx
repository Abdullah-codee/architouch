import { motion } from 'framer-motion';
import { Award, ArrowUpRight, CheckCircle2, Phone } from 'lucide-react';
import { ABOUT_CHAPTERS, ABOUT_GALLERY, SITE_INFO } from '../data/siteData';
import { CountUpStat, ImageReveal, Reveal, SectionHeading } from '../components/MotionPrimitives';
import FaqSection from '../components/FaqSection';

const CHAPTER_IMAGES = [
  '/images/about-4.webp',
  '/images/proj-living.jpg',
  '/images/about-3.webp',
  '/images/proj-bedroom.jpg',
];

const STUDIO_STAGGERED = [
  '/images/about-2.webp',
  '/images/about-5.webp',
  '/images/IMG_1469-1.jpg',
];

const PHILOSOPHY_VALUES = [
  { title: 'Original', desc: 'Bespoke concepts tailored to each family and space — never copy-paste templates.' },
  { title: 'Distinctive', desc: 'Refined textures, curated woods, and thoughtful proportions that age gracefully.' },
  { title: 'Accessible', desc: 'Clear communication, itemized cost sheets, and solutions aligned with your budget.' },
  { title: 'Honest', desc: 'Transparent timelines, authentic materials, and dedicated site supervision.' },
];

export default function AboutPage({ setPage }) {
  return (
    <div className="bg-[#f6f1e9]">
      {/* ==================== 0. ABOUT PAGE HERO ==================== */}
      <section className="relative min-h-[52vh] lg:min-h-[60vh] flex items-end overflow-hidden bg-[#2c3322]">
        <img
          src="/images/about-main.webp"
          alt="Designing spaces. Creating experiences."
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c3322] via-[#2c3322]/55 to-[#2c3322]/30" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-14 lg:py-20">
          <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#e9c888] mb-3">
            HOME / ABOUT US
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.03] max-w-4xl">
            Designing spaces. Creating experiences.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#e6e0d4] max-w-2xl leading-relaxed">
            Recognised among Chennai’s Top 50 Interior Design Firms — crafting timeless residential and commercial spaces with transparent execution.
          </p>
        </div>
      </section>

      {/* ==================== 1. STATS STRIP ==================== */}
      <section className="bg-[#faf7f2] border-b border-[#dfd8cc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center lg:text-left">
          <div>
            <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#1e201b]">
              <CountUpStat target={5.0} decimals={1} />
            </div>
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#434b34] mt-1">
              Google Rating
            </div>
            <div className="text-xs text-[#6e6a61]">Verified client reviews</div>
          </div>
          <div>
            <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#1e201b]">
              <CountUpStat target={200} suffix="+" />
            </div>
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#434b34] mt-1">
              Spaces Crafted
            </div>
            <div className="text-xs text-[#6e6a61]">Homes &amp; workplaces</div>
          </div>
          <div>
            <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#1e201b]">
              <CountUpStat target={6} />
            </div>
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#434b34] mt-1">
              Corporate Partners
            </div>
            <div className="text-xs text-[#6e6a61]">Long-term enterprise clients</div>
          </div>
          <div>
            <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#1e201b]">
              Top <CountUpStat target={50} />
            </div>
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#434b34] mt-1">
              In Chennai
            </div>
            <div className="text-xs text-[#6e6a61]">Recognised design studio</div>
          </div>
        </div>
      </section>

      {/* ==================== 2. WHO WE ARE (WITH CURTAIN IMAGE REVEAL) ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="WHO WE ARE · DESIGNING SPACES. CREATING EXPERIENCES."
              title="Trusted Interior Designers in Chennai"
              subtitle="THE ARCHITOUCH is one of the leading Turnkey Home Construction and interior designers in Tamilnadu and is recognized in Chennai’s top 50. We serve private clients, property developers, and commercial partners who value thoughtful design, quality materials, and skilled workmanship."
            />
            <Reveal delay={0.1} className="space-y-4 text-sm text-[#44403c] leading-relaxed">
              <p>
                We believe the world deserves design without boundaries, welcoming everyone but not dictating to anyone. That’s why we work by your side and on your side—providing full end-to-end support from initial consultation and space planning to execution and final finishing.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-2 border-y border-[#dfd8cc] py-4">
                <div>
                  <div className="font-serif text-lg font-semibold text-[#1e201b]">Residential</div>
                  <div className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#6e6a61]">Homes &amp; Villas</div>
                </div>
                <div>
                  <div className="font-serif text-lg font-semibold text-[#1e201b]">Commercial</div>
                  <div className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#6e6a61]">Offices &amp; Retail</div>
                </div>
                <div>
                  <div className="font-serif text-lg font-semibold text-[#1e201b]">Turnkey</div>
                  <div className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#6e6a61]">Design to Handover</div>
                </div>
              </div>
              <div className="space-y-2 pt-1">
                {[
                  'Recognized among Chennai’s Top 50 Interior Design Firms',
                  'Full end-to-end Turnkey Home Construction & Interior Solutions',
                  'Bespoke carpentry, itemized cost sheets, and dedicated project coordinators',
                ].map((t) => (
                  <div key={t} className="flex items-center gap-2.5 text-[#1c1917] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#9c783b] shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.16} className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setPage('contact')}
                className="group relative overflow-hidden inline-flex items-center gap-2 px-7 py-3.5 bg-[#2c3322] text-white text-xs font-bold uppercase tracking-[0.18em] cursor-pointer"
              >
                <span className="absolute inset-0 bg-[#9c783b] translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                <span className="relative z-10 inline-flex items-center gap-2">
                  Book a Consultation <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => setPage('projects')}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#1e201b]/30 text-xs font-bold uppercase tracking-[0.16em] text-[#1e201b] hover:border-[#434b34] transition-colors cursor-pointer"
              >
                See Our Projects
              </button>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-[#dfd8cc] bg-[#ede6da] shadow-xl">
              <ImageReveal
                src="/images/about-hero.webp"
                alt="About The Architouch"
                aspect="aspect-[4/4.3]"
                loading="eager"
              />
              <div className="absolute bottom-4 left-4 right-4 z-10 bg-white/95 backdrop-blur-md border border-[#e5dfd3] rounded-2xl p-4 flex items-center gap-3 shadow-lg">
                <Award className="w-7 h-7 text-[#9c783b] shrink-0" />
                <div className="text-xs sm:text-sm text-[#44403c]">
                  <strong className="text-[#1c1917]">Top 50 Studio in Chennai:</strong> Scaled floorplans, bespoke joinery, and transparent itemized costs per your pre-agreed budget.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. DEEP OLIVE STUDIO ETHOS & STAGGERED GALLERY ==================== */}
      <section className="bg-[#2c3322] text-[#f6f1e9] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#e9c888] mb-3">
                  <span>THE STUDIO</span>
                  <span className="w-8 h-px bg-[#e9c888]/60" />
                </div>
                <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white leading-[1.08]">
                  Design without boundaries.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <p className="text-sm text-[#dcd6c8] leading-relaxed mb-5">
                  Every space we craft balances architectural clarity with warmth and livability. Inside our studio, concepts evolve through curated material boards, bespoke carpentry, and meticulous finishing.
                </p>
                <button
                  type="button"
                  onClick={() => setPage('projects')}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#e9c888]/60 text-[#e9c888] text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#e9c888] hover:text-[#1c1917] transition-colors cursor-pointer"
                >
                  What We Have Done <ArrowUpRight className="w-4 h-4" />
                </button>
              </Reveal>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {STUDIO_STAGGERED.map((src, idx) => (
              <div key={src} className={idx === 1 ? 'sm:mt-10' : ''}>
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#363e2a] shadow-xl group">
                  <ImageReveal
                    src={src}
                    alt={`Studio Execution ${idx + 1}`}
                    aspect="aspect-[3/4]"
                    delay={idx * 0.1}
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. OUR PHILOSOPHY QUOTE & 4 PILLARS ==================== */}
      <section className="bg-[#ede6da]/60 border-y border-[#dfd8cc] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-3xl mb-12">
            <span className="font-serif text-6xl text-[#9c783b] leading-none block -mb-3">“</span>
            <p className="font-serif text-2xl sm:text-3xl font-medium text-[#1e201b] leading-snug">
              We believe in being original, distinctive and accessible—providing enduring value by discouraging short-lived trends in favor of timeless quality.
            </p>
            <div className="mt-4 text-[11px] font-bold tracking-[0.22em] uppercase text-[#434b34]">
              Our Philosophy · The Architouch
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PHILOSOPHY_VALUES.map((v, idx) => (
              <Reveal key={v.title} delay={idx * 0.06}>
                <div className="p-6 rounded-2xl bg-white border border-[#dfd8cc] h-full shadow-xs hover:border-[#434b34] transition-colors">
                  <h3 className="font-serif text-2xl font-semibold text-[#1e201b] mb-2">{v.title}</h3>
                  <p className="text-xs sm:text-sm text-[#5c5951] leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 5. FOUR CHAPTERS (ALTERNATING PROCESS WITH CURTAIN REVEALS) ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <SectionHeading
          eyebrow="HOW WE WORK"
          title="Four chapters, one considered journey."
          subtitle="From mood boards and material discovery to bespoke carpentry and transparent handover."
        />

        <div className="mt-14 space-y-16">
          {ABOUT_CHAPTERS.map((ch, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div
                key={ch.tag}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="rounded-2xl overflow-hidden border border-[#dfd8cc] bg-[#ede6da] shadow-md group">
                    <ImageReveal
                      src={CHAPTER_IMAGES[idx % CHAPTER_IMAGES.length]}
                      alt={ch.title}
                      aspect="aspect-[16/11]"
                      imgClassName="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
                <Reveal delay={0.08} className={`lg:col-span-6 space-y-4 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="text-xs font-bold tracking-[0.22em] text-[#9c783b] uppercase">
                    {ch.tag}
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1e201b]">
                    {ch.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5c5951] leading-relaxed">
                    {ch.desc}
                  </p>
                  {idx === ABOUT_CHAPTERS.length - 1 && (
                    <button
                      type="button"
                      onClick={() => setPage('contact')}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#2c3322] hover:text-[#9c783b] transition-colors pt-2 cursor-pointer"
                    >
                      Request a Cost Sheet <ArrowUpRight className="w-4 h-4" />
                    </button>
                  )}
                </Reveal>
              </div>
            );
          })}
        </div>

        {/* Consultation Callout Strip */}
        <Reveal className="mt-20 p-7 sm:p-9 rounded-2xl bg-[#faf7f2] border border-[#dfd8cc] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#9c783b]">
              Complimentary Consultation
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1e201b] mt-1">
              Speak directly with our senior interior design team.
            </h3>
          </div>
          <a
            href={SITE_INFO.phones[0].href}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#2c3322] text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#9c783b] transition-colors shrink-0"
          >
            <Phone className="w-4 h-4" /> {SITE_INFO.phones[0].label}
          </a>
        </Reveal>
      </section>

      {/* ==================== 6. INTERACTIVE FAQ ACCORDION ==================== */}
      <FaqSection />
    </div>
  );
}
