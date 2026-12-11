import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { Reveal, SectionHeading } from './MotionPrimitives';

const ROOMS = [
  {
    id: 'lounge-nook',
    label: 'Reading Lounge',
    beforeImage: '/images/ba-lounge-before.png',
    afterImage: '/images/ba-lounge-after.jpg',
  },
  {
    id: 'duplex-staircase',
    label: 'Duplex Staircase',
    beforeImage: '/images/ba-staircase-before.png',
    afterImage: '/images/ba-staircase-after.jpg',
  },
];

export default function BeforeAfterSlider() {
  const [pos, setPos] = useState(50);
  const [roomIdx, setRoomIdx] = useState(0);
  const current = ROOMS[roomIdx];

  return (
    <section className="bg-[#f2ede4] border-y border-[#e2dacb] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <SectionHeading
              eyebrow="CONCEPT TO REALITY"
              title="From Architectural Draft to Bespoke Luxury"
              subtitle="Drag the slider across the exact same space to compare our monochrome spatial concept against the finished luxury handover."
            />

            <div className="flex flex-wrap gap-2 pt-1">
              {ROOMS.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRoomIdx(i)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    i === roomIdx
                      ? 'bg-[#1c1917] text-white border-[#1c1917]'
                      : 'bg-white text-[#44403c] border-[#dfd7c8] hover:border-[#9c783b]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-semibold uppercase tracking-wider text-[#57534e]">
              <span className="px-3 py-1.5 rounded-full bg-white border border-[#dfd7c8]">
                Before: Raw / Civil Stage
              </span>
              <span className="px-3 py-1.5 rounded-full bg-[#9c783b] text-white">
                After: Finished Handover
              </span>
            </div>
          </div>

          <Reveal className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden border border-[#d9cbb0] shadow-xl aspect-[4/5] max-h-[560px] mx-auto select-none bg-white">
              {/* After Image (Full Color Finished Project) */}
              <img
                src={current.afterImage}
                alt={`After — ${current.label} Finished`}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <span className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-[#1c1917]/85 text-white text-[11px] font-bold tracking-wider uppercase">
                After · Finished
              </span>

              {/* Before Image (Real Pre-Interior / Civil & Structural Stage) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              >
                <img
                  src={current.beforeImage}
                  alt={`Before — ${current.label} Raw Site`}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#1c1917] text-[11px] font-bold tracking-wider uppercase shadow">
                  Before · Raw Site
                </span>
              </div>

              {/* Divider Line & Handle */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none"
                style={{ left: `${pos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border-2 border-[#9c783b] text-[#9c783b] flex items-center justify-center shadow-xl">
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>

              <input
                type="range"
                min={5}
                max={95}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label="Before and after comparison slider"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
