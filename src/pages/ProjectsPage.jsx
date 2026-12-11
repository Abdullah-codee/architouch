import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, Play } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import { SectionHeading } from '../components/MotionPrimitives';

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <SectionHeading
          eyebrow="WHAT WE DONE · PORTFOLIO"
          title="Executed Interior & Architectural Projects"
          subtitle="Browse all completed residential and commercial transformations, photos, and project walkthrough videos across Chennai."
        />
        <div className="flex items-center gap-2 bg-[#f2ede4] p-1.5 rounded-full border border-[#e2dacb] self-start">
          {['All', 'Residential', 'Commercial'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                filter === tab ? 'bg-[#1c1917] text-white' : 'text-[#57534e] hover:text-[#1c1917]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {visible.map((proj) => (
            <motion.div
              layout
              key={proj.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              whileHover={{ y: -6 }}
              onClick={() => setLightbox({ ...proj, playVideo: false })}
              className="group rounded-2xl overflow-hidden border border-[#e5dfd3] hover:border-[#a68246] cursor-pointer bg-white shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {proj.video && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setLightbox({ ...proj, playVideo: true }); }}
                    className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1c1917]/85 backdrop-blur-md text-white text-[11px] font-bold hover:bg-[#9c783b] transition-colors shadow cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" /> Watch Video
                  </button>
                )}
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 border border-[#e5dfd3] flex items-center justify-center text-[#1c1917] opacity-0 group-hover:opacity-100 transition-opacity shadow">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
              <div className="p-5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#9c783b] font-semibold">
                  {proj.category}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#1c1917] mt-0.5">{proj.title}</h3>
                <p className="text-xs text-[#57534e] mt-1">{proj.summary}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl overflow-hidden bg-white border border-[#e5dfd3] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-[#1c1917] hover:bg-[#1c1917] hover:text-white shadow cursor-pointer"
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
                  <span className="text-xs uppercase tracking-[0.2em] text-[#9c783b] font-semibold">{lightbox.category}</span>
                  <h3 className="font-serif text-3xl font-semibold text-[#1c1917] mt-1">{lightbox.title}</h3>
                  <p className="text-sm text-[#57534e] mt-1">{lightbox.summary}</p>
                </div>
                {lightbox.video && (
                  <button
                    type="button"
                    onClick={() => setLightbox((l) => ({ ...l, playVideo: !l.playVideo }))}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#9c783b] text-white text-xs font-bold hover:bg-[#82612c] cursor-pointer"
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
