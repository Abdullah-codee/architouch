import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Phone, Menu, X, ArrowRight, Mail, MessageCircle, MapPin } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', sub: 'Overview & Highlights' },
  { id: 'about', label: 'About', sub: 'Our Story & Philosophy' },
  { id: 'services', label: 'Services', sub: 'Home & Commercial' },
  { id: 'projects', label: 'Projects', sub: 'Photos & Walkthroughs' },
  { id: 'other-works', label: 'Other Works', sub: 'Turnkey & UPVC' },
  { id: 'contact', label: 'Contact', sub: 'Book Consultation' },
];

export default function Navbar({ page, setPage }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const overlayHero = page === 'home' && !scrolled;

  const go = (id) => {
    setPage(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#e9c888] origin-left z-50"
      />

      <header
        className={`z-40 transition-all duration-300 ${
          page === 'home' ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
        } ${
            overlayHero
              ? 'bg-gradient-to-b from-[#161511]/80 to-transparent border-b border-white/10'
              : 'bg-white/95 backdrop-blur-xl border-b border-[#dfd8cc] shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 lg:h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => go('home')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <motion.div
              initial={{ opacity: 0, x: -14, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.06 }}
              className="animate-logo-float"
            >
              <img
                src={overlayHero ? SITE_INFO.logo : SITE_INFO.logoDark}
                alt="The Architouch"
                className={`h-11 sm:h-12 w-auto object-contain ${
                  overlayHero ? 'drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]' : ''
                }`}
              />
            </motion.div>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    overlayHero
                      ? active ? 'text-white font-semibold' : 'text-white/80 hover:text-white'
                      : active ? 'text-[#1e201b] font-semibold' : 'text-[#5c5951] hover:text-[#1e201b]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="navUnderline"
                      className={`absolute left-3 right-3 -bottom-0.5 h-[2px] ${
                        overlayHero ? 'bg-[#e9c888]' : 'bg-[#434b34]'
                      }`}
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => go('contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e9c888] text-[#1c1917] text-[11px] font-bold tracking-[0.14em] uppercase hover:bg-[#f2d8a3] transition-all shadow-md cursor-pointer"
            >
              Get a Free Quote
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e9c888] text-[#1c1917] text-xs font-bold shadow cursor-pointer"
            >
              <Menu className="w-4 h-4" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Top-Down Architectural Overlay Menu (No side drawer, z-[60] above floating buttons) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-6%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-6%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-[#1e2418] text-white flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            {/* Top Bar */}
            <div className="px-5 py-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <img src={SITE_INFO.logo} alt="The Architouch" className="h-10 w-auto object-contain" />
                <span className="text-[10px] tracking-[0.22em] uppercase text-[#e9c888] font-semibold">
                  Chennai
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-white hover:bg-[#e9c888] hover:text-[#1c1917] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" /> Close
              </button>
            </div>

            {/* Centered 2-Column Editorial Grid */}
            <div className="px-5 py-8 my-auto">
              <div className="text-[10px] tracking-[0.25em] uppercase text-[#e9c888] font-semibold mb-4">
                NAVIGATION
              </div>
              <div className="grid grid-cols-2 gap-3">
                {NAV_ITEMS.map((item, idx) => {
                  const active = page === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      onClick={() => go(item.id)}
                      className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#e9c888] text-[#1c1917] border-[#e9c888]'
                          : 'bg-white/5 text-white border-white/10 hover:border-[#e9c888]/60'
                      }`}
                    >
                      <div className={`font-serif text-2xl font-semibold leading-tight ${active ? 'text-[#1c1917]' : 'text-white'}`}>
                        {item.label}
                      </div>
                      <div className={`text-[11px] mt-1 ${active ? 'text-[#1c1917]/80 font-medium' : 'text-white/60'}`}>
                        {item.sub}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Contact & Quote Dock */}
            <div className="px-5 py-5 border-t border-white/10 bg-[#151911] space-y-3">
              <div className="flex items-center justify-between text-[11px] text-white/70">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#e9c888]" /> Poonamallee, Chennai
                </span>
                <span>{SITE_INFO.phones[0].label}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={SITE_INFO.phones[0].href}
                  className="inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-white"
                >
                  <Phone className="w-3.5 h-3.5 text-[#e9c888]" /> Call Us
                </a>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </div>
              <button
                type="button"
                onClick={() => go('contact')}
                className="w-full py-3.5 rounded-xl bg-[#e9c888] text-[#1c1917] text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Get a Free Quote <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
