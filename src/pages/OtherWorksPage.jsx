import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { OTHER_WORKS_ITEMS, SITE_INFO } from '../data/siteData';
import { ImageReveal, Reveal, SectionHeading } from '../components/MotionPrimitives';
import FaqSection from '../components/FaqSection';

const WORK_SECTIONS = [
  {
    slug: 'pre-construction',
    number: '01',
    title: OTHER_WORKS_ITEMS[0].title,
    desc: OTHER_WORKS_ITEMS[0].desc,
    images: [OTHER_WORKS_ITEMS[0].image, '/images/WhatsApp-Image-2024-05-14-at-12.52.57-AM.jpeg'],
    highlights: ['Feasibility studies & site survey', '3D visualization & CAD layouts', 'Itemized budget & timeline planning'],
  },
  {
    slug: 'renovation',
    number: '02',
    title: OTHER_WORKS_ITEMS[1].title,
    desc: OTHER_WORKS_ITEMS[1].desc,
    images: [OTHER_WORKS_ITEMS[1].image, '/images/WhatsApp-Image-2024-05-13-at-11.39.05-PM-1.jpeg'],
    highlights: ['Layout re-planning & civil changes', 'Modern material & lighting upgrades', 'Complete home & office remodeling'],
  },
  {
    slug: 'maintenance',
    number: '03',
    title: OTHER_WORKS_ITEMS[2].title,
    desc: OTHER_WORKS_ITEMS[2].desc,
    images: [OTHER_WORKS_ITEMS[2].image, '/images/WhatsApp-Image-2024-05-14-at-1.08.18-AM.jpeg'],
    highlights: ['Routine inspections & touch-ups', 'Preventive servicing & carpentry', 'Responsive repair team in Chennai'],
  },
  {
    slug: 'mep-upvc',
    number: '04',
    title: OTHER_WORKS_ITEMS[3].title,
    desc: OTHER_WORKS_ITEMS[3].desc,
    images: [OTHER_WORKS_ITEMS[3].image, '/images/9041.jpg'],
    highlights: ['Concealed electrical & plumbing', 'Precision interior & exterior painting', 'UPVC windows, Netlon & glass partitions'],
  },
];

export default function OtherWorksPage({ setPage }) {
  const [active, setActive] = useState(WORK_SECTIONS[0].slug);

  useEffect(() => {
    const sections = WORK_SECTIONS.map((w) => document.getElementById(w.slug)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (slug) => {
    const el = document.getElementById(slug);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActive(slug);
  };

  return (
    <div className="bg-[#f6f1e9]">
      {/* ==================== 0. OTHER WORKS PAGE HERO ==================== */}
      <section className="relative min-h-[50vh] lg:min-h-[58vh] flex items-end overflow-hidden bg-[#2c3322]">
        <img
          src="/images/ow-construction.webp"
          alt="Construction and turnkey works by The Architouch"
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c3322] via-[#2c3322]/55 to-[#2c3322]/30" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-14 lg:py-20">
          <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#e9c888] mb-3">
            HOME / OTHER WORKS
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.03] max-w-4xl">
            Built, restored and <em className="italic text-[#e9c888]">maintained</em>.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#e6e0d4] max-w-2xl leading-relaxed">
            Beyond interiors, The Architouch offers construction, pre-construction planning, renovation, maintenance and specialist finishes — one team from the ground up.
          </p>
        </div>
      </section>

      {/* ==================== 1. TURNKEY CAPABILITY WITH STICKY INDEX ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="TURNKEY CAPABILITY"
            title="Every stage, brought under one roof."
            subtitle="A single point of accountability for the structure, the services and the finishing — so the vision survives the handover."
          />
          <a
            href={SITE_INFO.phones[0].href}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-3 border border-[#1e201b]/30 text-xs font-bold tracking-[0.16em] uppercase text-[#1e201b] hover:bg-[#2c3322] hover:text-white transition-all shrink-0"
          >
            <Phone className="w-3.5 h-3.5" /> {SITE_INFO.phones[0].label}
          </a>
        </div>

        {/* Mobile quick pills */}
        <div className="flex gap-2 overflow-x-auto pb-3 lg:hidden">
          {WORK_SECTIONS.map((w) => (
            <button
              key={w.slug}
              type="button"
              onClick={() => scrollToSection(w.slug)}
              className={`shrink-0 rounded-full border px-4 py-2 text-[10px] font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                active === w.slug
                  ? 'border-[#2c3322] bg-[#2c3322] text-white'
                  : 'border-[#dfd8cc] bg-white text-[#5c5951]'
              }`}
            >
              {w.title}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-12 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-16">
          {/* Desktop Sticky Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 border-l border-[#dfd8cc]">
              {WORK_SECTIONS.map((w) => (
                <button
                  key={w.slug}
                  type="button"
                  onClick={() => scrollToSection(w.slug)}
                  className={`group relative flex w-full items-center gap-3 py-3.5 pl-5 text-left transition-colors cursor-pointer ${
                    active === w.slug ? 'text-[#1e201b] font-semibold' : 'text-[#6e6a61] hover:text-[#1e201b]'
                  }`}
                >
                  <span
                    className={`absolute top-0 -left-px h-full w-0.5 origin-top bg-[#9c783b] transition-transform duration-300 ${
                      active === w.slug ? 'scale-y-100' : 'scale-y-0'
                    }`}
                  />
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#9c783b]">{w.number}</span>
                  <span className="text-xs leading-snug">{w.title}</span>
                </button>
              ))}
              <div className="mt-8 border-t border-[#dfd8cc] pt-6 pl-5">
                <p className="text-[10px] font-bold leading-relaxed tracking-[0.18em] text-[#6e6a61] uppercase">
                  Poonamallee
                  <br />
                  Chennai — 600056
                </p>
              </div>
            </div>
          </aside>

          {/* Alternating 2-Image Staggered Capability Blocks */}
          <div className="space-y-16 sm:space-y-20">
            {WORK_SECTIONS.map((w, i) => (
              <div
                key={w.slug}
                id={w.slug}
                className="scroll-mt-28 border-t border-[#dfd8cc] pt-12 first:border-t-0 first:pt-0"
              >
                <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-12">
                  <div className={`relative ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="grid grid-cols-5 gap-3">
                      <ImageReveal
                        src={w.images[0]}
                        alt={w.title}
                        aspect="aspect-[3/4]"
                        className="col-span-3 rounded-xl shadow-md"
                      />
                      <ImageReveal
                        src={w.images[1]}
                        alt={`${w.title} detail`}
                        aspect="aspect-[3/4]"
                        delay={0.12}
                        className="col-span-2 mt-8 rounded-xl shadow-md"
                      />
                    </div>
                  </div>

                  <Reveal delay={0.08} className={i % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-bold tracking-[0.22em] text-[#9c783b]">{w.number}</span>
                      <span className="h-px w-10 bg-[#c7bfb0]" />
                      <span className="text-[10px] font-bold tracking-[0.2em] text-[#6e6a61] uppercase">
                        Other Works
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#1e201b] leading-tight">
                      {w.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#5c5951] leading-relaxed">{w.desc}</p>

                    <div className="mt-6 space-y-2.5 border-t border-[#dfd8cc] pt-5">
                      {w.highlights.map((h) => (
                        <div key={h} className="flex items-center gap-2.5 text-sm font-medium text-[#1e201b]">
                          <Check className="w-4 h-4 text-[#9c783b] shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setPage('contact')}
                      className="mt-7 inline-flex items-center gap-2 px-6 py-3 bg-[#2c3322] text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#9c783b] transition-colors cursor-pointer"
                    >
                      Enquire for {w.title} <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
    </div>
  );
}
