import { useState } from 'react';
import { Calculator, ArrowUpRight, Sparkles } from 'lucide-react';
import { Reveal, SectionHeading } from './MotionPrimitives';
import { SITE_INFO } from '../data/siteData';

const FLOOR_OPTIONS = [
  { id: '1', label: 'Ground / 1 Level', mult: 1 },
  { id: '2', label: 'G + 1 (2 Levels)', mult: 2 },
  { id: '3', label: 'G + 2 (3 Levels)', mult: 3 },
  { id: '4', label: 'G + 3 (4 Levels)', mult: 4 },
];

const TIER_PRESETS = [
  { label: 'Essential Interiors', rate: 1450 },
  { label: 'Premium Interiors', rate: 1950 },
  { label: 'Turnkey + Construction', rate: 2200 },
];

export default function CostEstimator({ onRequestQuote }) {
  const [area, setArea] = useState(1500);
  const [floors, setFloors] = useState(1);
  const [rate, setRate] = useState(1950);

  const totalArea = (Number(area) || 0) * floors;
  const totalCost = totalArea * (Number(rate) || 0);

  const fmtInr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

  const waUrl = `https://wa.me/919087333356?text=${encodeURIComponent(
    `Hi The Architouch, I used your Cost Estimator:\n• Built-up Area: ${totalArea.toLocaleString('en-IN')} sq.ft. (${floors} level${floors > 1 ? 's' : ''})\n• Selected Rate: ₹${rate}/sq.ft.\n• Indicative Estimate: ${fmtInr(totalCost)}\nPlease share a detailed quotation.`
  )}`;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-24">
      <SectionHeading
        eyebrow="INSTANT COST ESTIMATOR"
        title="Plan Your Interior & Construction Budget"
        subtitle="Adjust your built-up area, number of floors, and finish grade for an indicative estimate before requesting an itemized cost sheet."
      />

      <Reveal delay={0.1} className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Inputs */}
        <div className="lg:col-span-7 p-7 sm:p-9 rounded-3xl bg-white border border-[#e5dfd3] shadow-sm flex flex-col justify-between space-y-6">
          <div>
            <label className="block text-[11px] font-bold tracking-[0.18em] uppercase text-[#57534e] mb-2">
              Built-Up Area Per Floor (Sq. Ft.)
            </label>
            <input
              type="number"
              min={200}
              max={25000}
              step={50}
              value={area}
              onChange={(e) => setArea(Math.max(0, Number(e.target.value)))}
              className="w-full px-4 py-3.5 rounded-xl bg-[#faf8f4] border border-[#dfd7c8] text-base font-semibold text-[#1c1917] focus:outline-none focus:border-[#9c783b]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold tracking-[0.18em] uppercase text-[#57534e] mb-2.5">
              Number of Floors / Levels
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {FLOOR_OPTIONS.map((f) => {
                const active = floors === f.mult;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFloors(f.mult)}
                    className={`px-3 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#1c1917] text-white border-[#1c1917] shadow-md'
                        : 'bg-[#f6f2ea] text-[#44403c] border-[#e2dacb] hover:border-[#a68246]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#57534e]">
                Illustrative Finish Rate (₹ / Sq. Ft.)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {TIER_PRESETS.map((t) => (
                  <button
                    key={t.label}
                    type="button"
                    onClick={() => setRate(t.rate)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                      rate === t.rate
                        ? 'bg-[#9c783b] text-white border-[#9c783b]'
                        : 'bg-[#faf8f4] text-[#57534e] border-[#dfd7c8] hover:border-[#9c783b]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <input
              type="number"
              min={500}
              max={10000}
              step={50}
              value={rate}
              onChange={(e) => setRate(Math.max(0, Number(e.target.value)))}
              className="w-full px-4 py-3.5 rounded-xl bg-[#faf8f4] border border-[#dfd7c8] text-base font-semibold text-[#1c1917] focus:outline-none focus:border-[#9c783b]"
            />
          </div>
        </div>

        {/* Right Result Card */}
        <div className="lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#f3ece0] via-[#efe5d4] to-[#e7dac3] border border-[#d8c5a0] shadow-lg flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#8f6c32] mb-5">
              <Calculator className="w-4 h-4" /> Indicative Estimate
            </div>

            <div className="text-xs uppercase tracking-wider text-[#57534e] font-semibold">
              Total Built-Up Area
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#1c1917] mt-1">
              {totalArea.toLocaleString('en-IN')} sq. ft.
            </div>

            <div className="text-xs uppercase tracking-wider text-[#57534e] font-semibold mt-6">
              Estimated Project Cost
            </div>
            <div className="font-serif text-4xl sm:text-5xl font-bold text-[#9c783b] mt-1">
              {fmtInr(totalCost)}
            </div>

            <p className="text-xs text-[#57534e] leading-relaxed mt-5">
              Indicative estimate only. Actual costs depend on material specifications, bespoke joinery, site conditions, and project scope.
            </p>
          </div>

          <div className="mt-8 space-y-2.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#9c783b] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#82612c] transition-colors shadow-md"
            >
              <Sparkles className="w-4 h-4" /> Request Detailed Quotation <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onRequestQuote}
              className="w-full px-6 py-3 rounded-xl bg-white/80 border border-[#d4c2a0] text-xs font-semibold text-[#1c1917] hover:bg-white transition-colors cursor-pointer"
            >
              Book Doorstep Consultation ({SITE_INFO.phones[0].label})
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
