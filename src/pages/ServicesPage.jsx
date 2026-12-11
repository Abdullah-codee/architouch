import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { COMMERCIAL_INTERIORS, HOME_INTERIORS, MAJOR_SERVICES, SERVICE_OTHER_WORKS } from '../data/siteData';
import { Reveal, SectionHeading } from '../components/MotionPrimitives';
import CostEstimator from '../components/CostEstimator';
import FaqSection from '../components/FaqSection';

const INCLUDED = [
  'Space planning & 3D visualisation',
  'Material and finish selection',
  'Modular kitchens and wardrobes',
  'False ceiling, lighting & electricals',
  'Custom furniture & joinery',
  'On-site coordination & handover',
];

export default function ServicesPage({ setPage }) {
  const [preview, setPreview] = useState(null);

  return (
    <div className="bg-[#f6f1e9]">
      {/* ==================== 0. SERVICES PAGE HERO ==================== */}
      <section className="relative min-h-[50vh] lg:min-h-[58vh] flex items-end overflow-hidden bg-[#2c3322]">
        <img
          src="/images/g-31.webp"
          alt="Services by The Architouch"
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c3322] via-[#2c3322]/55 to-[#2c3322]/30" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-14 lg:py-20">
          <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#e9c888] mb-3">
            HOME / SERVICES
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.03] max-w-4xl">
            Designed around the way you <em className="italic text-[#e9c888]">live</em>.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#e6e0d4] max-w-2xl leading-relaxed">
            From one room to a complete turnkey home — interior design, space planning, modular joinery, lighting and renovation, delivered by one accountable team.
          </p>
        </div>
      </section>

      {/* ==================== 1. WHAT WE DO (SPLIT + NUMBERED DISCIPLINES) ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 items-start">
          <div>
            <SectionHeading
              eyebrow="WHAT WE DO"
              title="One studio. Every detail."
              subtitle="From creative design planning to complete interior transformations and renovations, we offer personalised solutions to suit your space, style and requirements."
            />
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#44403c]">
              {INCLUDED.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#9c783b] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <Reveal delay={0.12} className="mt-8">
              <button
                type="button"
                onClick={() => setPage('contact')}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2c3322] text-white text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#9c783b] transition-colors cursor-pointer"
              >
                Request a Quote <ArrowUpRight className="w-4 h-4" />
              </button>
            </Reveal>
          </div>

          <div className="border-t border-[#dfd8cc]">
            {MAJOR_SERVICES.map((srv, idx) => (
              <Reveal key={srv.num} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => setPage('projects')}
                  className="group flex w-full items-start gap-5 border-b border-[#dfd8cc] py-6 text-left sm:gap-7 cursor-pointer"
                >
                  <span className="mt-1 text-[11px] font-bold tracking-[0.22em] text-[#9c783b]">{srv.num}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1e201b] group-hover:text-[#9c783b] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-[#5c5951] leading-relaxed">{srv.desc}</p>
                  </div>
                  <ArrowUpRight className="mt-2 w-4 h-4 shrink-0 text-[#9c783b]/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9c783b]" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 2. HOME INTERIORS (12 ITEMS, 3:4 PORTRAIT CARDS) ==================== */}
      <section className="bg-[#faf7f2] border-y border-[#dfd8cc] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <SectionHeading
              eyebrow="HOME INTERIORS"
              title="Rooms made to feel like you."
              subtitle="Wardrobes, bedrooms, kitchens, crockery units, TV walls, pooja rooms and balconies — planned precisely, finished beautifully."
            />
            <button
              type="button"
              onClick={() => setPage('projects')}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 border border-[#1e201b]/30 text-[11px] font-bold tracking-[0.16em] uppercase text-[#1e201b] hover:bg-[#2c3322] hover:text-white transition-all cursor-pointer"
            >
              View Portfolio <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOME_INTERIORS.map((item, idx) => (
              <Reveal key={item.title} delay={(idx % 3) * 0.05}>
                <button
                  type="button"
                  onClick={() => setPreview({ ...item, category: 'Home Interiors' })}
                  className="group relative block w-full overflow-hidden rounded-2xl bg-[#ede6da] text-left shadow-sm cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={`${item.title} interior by The Architouch`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/4.6] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e201b]/85 via-[#1e201b]/15 to-transparent" />
                  <span className="absolute top-4 right-4 flex w-9 h-9 translate-y-1 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-white">{item.title}</h3>
                      <p className="text-xs text-white/80 mt-0.5 line-clamp-1">{item.desc}</p>
                    </div>
                    <span className="text-[10px] font-bold tracking-[0.18em] text-[#e9c888]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 3. COMMERCIAL INTERIORS (DEEP OLIVE BAND) ==================== */}
      <section className="bg-[#2c3322] text-[#f6f1e9] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#e9c888] mb-3">
              <span>COMMERCIAL INTERIORS</span>
              <span className="w-8 h-px bg-[#e9c888]/60" />
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white leading-[1.08]">
              Workspaces &amp; retail built for impact.
            </h2>
            <p className="mt-3 text-sm text-[#dcd6c8]">
              Functional, brand-aligned commercial design across offices, healthcare, hospitality, gyms, salons, and showrooms.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMMERCIAL_INTERIORS.map((item, idx) => (
              <Reveal key={item.title} delay={(idx % 4) * 0.05}>
                <button
                  type="button"
                  onClick={() => setPreview({ ...item, category: 'Commercial Interiors' })}
                  className="group relative block w-full overflow-hidden rounded-2xl bg-[#363e2a] border border-white/10 text-left shadow-lg cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/4.2] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181c12]/90 via-[#181c12]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="font-serif text-xl font-semibold text-white">{item.title}</h3>
                    <p className="text-[11px] text-[#dcd6c8] mt-0.5 line-clamp-2">{item.desc}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. TURNKEY & OTHER SERVICES STRIP ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            eyebrow="END-TO-END CAPABILITIES"
            title="Construction, Maintenance & Specialist Finishes"
          />
          <button
            type="button"
            onClick={() => setPage('other-works')}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 border border-[#1e201b]/30 text-[11px] font-bold tracking-[0.16em] uppercase text-[#1e201b] hover:bg-[#2c3322] hover:text-white transition-all cursor-pointer"
          >
            Explore Other Works <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {SERVICE_OTHER_WORKS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.04}>
              <div
                onClick={() => setPreview({ ...item, category: 'Turnkey Capability', desc: 'Executed by our dedicated in-house engineering and finishing teams.' })}
                className="group rounded-xl overflow-hidden bg-white border border-[#dfd8cc] hover:border-[#434b34] transition-all cursor-pointer shadow-xs"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 text-center">
                  <div className="font-serif text-base font-semibold text-[#1e201b]">{item.title}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CostEstimator onRequestQuote={() => setPage('contact')} />

      <FaqSection />

      {/* Lightbox */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full overflow-hidden rounded-2xl bg-white border border-[#dfd8cc] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-[#1e201b] hover:bg-[#2c3322] hover:text-white transition-colors shadow cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img src={preview.image} alt={preview.title} className="w-full max-h-[65vh] object-cover" />
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#9c783b]">
                    {preview.category}
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1e201b] mt-0.5">{preview.title}</h3>
                  {preview.desc && <p className="text-sm text-[#5c5951] mt-1">{preview.desc}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPreview(null);
                    setPage('contact');
                  }}
                  className="shrink-0 px-5 py-2.5 bg-[#2c3322] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#9c783b] transition-colors cursor-pointer"
                >
                  Get Quote
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
