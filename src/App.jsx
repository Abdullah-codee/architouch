import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ScrollProgressBar } from './components/MotionPrimitives';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ServicesPage from './pages/ServicesPage';
import OtherWorksPage from './pages/OtherWorksPage';
import ContactPage from './pages/ContactPage';
import LeadChatbot from './components/LeadChatbot';
import { SITE_INFO } from './data/siteData';

export default function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f1e9] text-[#1e201b]">
      <ScrollProgressBar />
      <Navbar page={page} setPage={setPage} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {page === 'home' && <HomePage setPage={setPage} />}
            {page === 'about' && <AboutPage setPage={setPage} />}
            {page === 'projects' && <ProjectsPage />}
            {page === 'services' && <ServicesPage setPage={setPage} />}
            {page === 'other-works' && <OtherWorksPage setPage={setPage} />}
            {page === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setPage={setPage} />

      <LeadChatbot />

      {/* Floating Call Button on Bottom-Left (Icon Only + Ring Animation) */}
      <a
        href={SITE_INFO.phones[0].href}
        aria-label="Call The Architouch"
        title="Call The Architouch"
        className="fixed bottom-5 left-4 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/95 backdrop-blur-md border border-[#d9cbb0] text-[#9c783b] shadow-xl hover:border-[#9c783b] hover:scale-105 transition-all"
      >
        <span className="absolute inset-0 rounded-full border-2 border-[#9c783b]/35 animate-ping [animation-duration:2.6s] pointer-events-none" />
        <motion.span
          animate={{ rotate: [0, -14, 14, -10, 10, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 2.8, ease: 'easeInOut' }}
          className="relative z-10 flex items-center justify-center"
        >
          <Phone className="w-5 h-5" />
        </motion.span>
      </a>
    </div>
  );
}
