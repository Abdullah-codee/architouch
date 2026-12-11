import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Plus } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { SITE_INFO } from '../data/siteData';

const FAQS = [
  {
    q: 'How long does a full 2BHK or 3BHK interior project take in Chennai?',
    a: 'Most 2BHK and 3BHK modular + turnkey interior projects are completed within 45 to 75 days from final design sign-off, with weekly milestone updates and a dedicated site coordinator.',
  },
  {
    q: 'Do you provide itemized pricing before starting work?',
    a: 'Yes. Every consultation includes a transparent, itemized cost sheet covering modular carpentry, materials, hardware, electrical, false ceiling, and finishing—so there are zero surprise add-ons.',
  },
  {
    q: 'Can you handle both renovation of old homes and brand-new flats?',
    a: 'Yes! Alongside new apartment & villa interiors, we undertake civil renovations, kitchen remodeling, waterproofing, painting, UPVC windows, and turnkey maintenance across Chennai.',
  },
  {
    q: 'Which commercial spaces do you design and execute?',
    a: 'We design corporate offices, executive cabins, healthcare clinics, restaurants, retail stores, salons, gyms, and hotel lobbies—trusted by partners like Aban Offshore, KEI, FRACSN, RISINGTON, and House of Hiranandani.',
  },
  {
    q: 'How do I book a free consultation or site visit?',
    a: `You can call us directly on ${SITE_INFO.phones[0].label}, message us on WhatsApp, or use the quick quote assistant on this page to schedule a complimentary designer visit at your property.`,
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="relative overflow-hidden bg-[#faf7f2] border-t border-[#dfd8cc] py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#9c783b]" />
              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#9c783b]">FAQ</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1e201b] leading-[1.06] mt-4">
              Questions, <span className="italic text-[#9c783b]">answered</span>.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5c5951]">
              Everything you need to know before we begin. If your question is not here, we are one call away.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-8 border border-[#dfd8cc] bg-[#f6f1e9] p-6 rounded-2xl">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#6e6a61]">Still curious?</p>
              <p className="mt-2 font-serif text-2xl font-semibold text-[#1e201b]">Talk to a designer.</p>
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-[#2c3322] px-5 py-3 text-[11px] font-bold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#9c783b]"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
              <div className="mt-4 border-t border-[#dfd8cc] pt-3">
                <a
                  href={SITE_INFO.phones[0].href}
                  className="text-sm font-semibold text-[#1e201b] hover:text-[#9c783b] transition-colors"
                >
                  {SITE_INFO.phones[0].label}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div>
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <Reveal key={item.q} delay={idx * 0.04}>
                <div className="border-b border-[#dfd8cc] first:border-t">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left cursor-pointer"
                  >
                    <span className="flex min-w-0 gap-4 sm:gap-6">
                      <span className="mt-1.5 text-[11px] font-bold tracking-[0.18em] text-[#9c783b]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl font-semibold text-[#1e201b] leading-snug transition-colors duration-300 group-hover:text-[#9c783b]">
                        {item.q}
                      </span>
                    </span>
                    <span
                      className={`mt-1 flex w-7 h-7 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                        isOpen
                          ? 'rotate-45 border-[#9c783b] bg-[#9c783b] text-white'
                          : 'border-[#c7bfb0] text-[#5c5951] group-hover:border-[#9c783b]'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pr-10 pb-6 pl-9 sm:pl-12 text-sm leading-relaxed text-[#5c5951]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
