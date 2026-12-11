import { useState } from 'react';
import { ArrowUpRight, Check, Clock, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { ImageReveal, Reveal, SectionHeading } from '../components/MotionPrimitives';
import CostEstimator from '../components/CostEstimator';
import FaqSection from '../components/FaqSection';

const PROJECT_TYPES = [
  'Home interiors',
  'Modular kitchen',
  'Commercial interiors',
  'Renovation',
  'Construction',
  'Other works',
  'Just exploring',
];

const BUDGETS = ['Not sure yet', 'Under ₹5 lakh', '₹5 – 10 lakh', '₹10 – 25 lakh', '₹25 lakh +'];

const FIELD_CLASS =
  'w-full border-b border-[#c7bfb0] bg-transparent py-3 text-sm text-[#1e201b] placeholder:text-[#8c8578] transition-colors focus:border-[#9c783b] focus:outline-none';
const LABEL_CLASS = 'text-[10px] font-bold tracking-[0.2em] text-[#6e6a61] uppercase';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    type: PROJECT_TYPES[0],
    location: '',
    budget: BUDGETS[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = [
      'Hello The Architouch, I would like to book a consultation.',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : '',
      `Project type: ${form.type}`,
      form.location ? `Location: ${form.location}` : '',
      `Budget: ${form.budget}`,
      form.message ? `Message: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted(true);
    window.open(
      `https://wa.me/919087333356?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <div className="bg-[#f6f1e9]">
      {/* ==================== 0. CONTACT PAGE HERO ==================== */}
      <section className="relative min-h-[48vh] lg:min-h-[54vh] flex items-end overflow-hidden bg-[#2c3322]">
        <img
          src="/images/about-1.webp"
          alt="Contact The Architouch"
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c3322] via-[#2c3322]/55 to-[#2c3322]/30" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-14 lg:py-20">
          <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#e9c888] mb-3">
            HOME / CONTACT US
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.03] max-w-4xl">
            Let’s design something <em className="italic text-[#e9c888]">considered</em>.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#e6e0d4] max-w-2xl leading-relaxed">
            Tell us about your space, your ideas and your timeline. We will arrange a complimentary consultation with one of our senior designers.
          </p>
        </div>
      </section>

      {/* ==================== 1. 4-COLUMN QUICK CONTACT STRIP ==================== */}
      <section className="border-b border-[#dfd8cc] bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid divide-y divide-[#dfd8cc] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {[
            {
              Icon: MapPin,
              label: 'Visit the studio',
              value: SITE_INFO.addresses[0],
              extra: SITE_INFO.addresses[1],
            },
            {
              Icon: Phone,
              label: 'Call us',
              value: SITE_INFO.phones[0].label,
              extra: `${SITE_INFO.phones[1].label} · ${SITE_INFO.phones[2].label}`,
              href: SITE_INFO.phones[0].href,
            },
            {
              Icon: Mail,
              label: 'Write to us',
              value: SITE_INFO.email,
              href: `mailto:${SITE_INFO.email}`,
            },
            {
              Icon: Clock,
              label: 'Studio hours',
              value: SITE_INFO.hours,
              extra: 'Sunday by appointment',
            },
          ].map(({ Icon, label, value, extra, href }, idx) => (
            <Reveal
              key={label}
              delay={idx * 0.06}
              className="group relative py-7 sm:px-6 lg:px-7 first:lg:pl-0 last:lg:pr-0"
            >
              <Icon className="w-4 h-4 text-[#9c783b]" strokeWidth={1.6} />
              <p className="mt-4 text-[10px] font-bold tracking-[0.2em] text-[#6e6a61] uppercase">{label}</p>
              {href ? (
                <a
                  href={href}
                  className="mt-2 block text-sm font-semibold text-[#1e201b] hover:text-[#9c783b] transition-colors"
                >
                  {value}
                </a>
              ) : (
                <p className="mt-2 text-sm text-[#1e201b] leading-relaxed">{value}</p>
              )}
              {extra && <p className="mt-1 text-xs text-[#6e6a61]">{extra}</p>}
              <span className="absolute bottom-4 left-0 sm:left-6 lg:left-7 h-px w-0 bg-[#9c783b] transition-all duration-500 group-hover:w-10" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ==================== 2. EDITORIAL ENQUIRY FORM + STUDIO CARD ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 items-start">
          <div>
            <SectionHeading
              eyebrow="BOOK CONSULTATION"
              title="Share your project details."
              subtitle="Fill in your room count, location, and estimated budget — your enquiry opens directly with our Chennai design desk."
            />

            <form onSubmit={handleSubmit} className="mt-10 space-y-6 bg-white border border-[#dfd8cc] p-7 sm:p-10 rounded-2xl shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className={LABEL_CLASS}>Your Name *</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Arjun Krishnan"
                    className={FIELD_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Phone / WhatsApp *</label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className={FIELD_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className={LABEL_CLASS}>Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className={FIELD_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Property Location</label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g., Anna Nagar, Chennai"
                    className={FIELD_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className={LABEL_CLASS}>Project Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className={FIELD_CLASS}
                  >
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={LABEL_CLASS}>Indicative Budget</label>
                  <select
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className={FIELD_CLASS}
                  >
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={LABEL_CLASS}>Tell Us About Your Space</label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="2BHK / 3BHK / Villa / Office, possession timeline, or specific rooms..."
                  className={FIELD_CLASS}
                />
              </div>

              {submitted && (
                <div className="flex items-center gap-2.5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium">
                  <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Thank you! Your project brief is ready in WhatsApp — our senior designer will respond shortly.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#2c3322] text-white text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#9c783b] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" /> Send Enquiry on WhatsApp
              </button>
            </form>
          </div>

          {/* Right Studio Preview Card */}
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden border border-[#dfd8cc] bg-[#ede6da] shadow-lg">
              <ImageReveal
                src="/images/about-hero.webp"
                alt="The Architouch Chennai Studio"
                aspect="aspect-[4/3]"
                loading="eager"
              />
            </div>

            <div className="rounded-2xl bg-[#2c3322] text-[#f6f1e9] p-7 space-y-4 shadow-lg">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#e9c888]">
                <Sparkles className="w-3.5 h-3.5" /> Complimentary Studio Visit
              </div>
              <h3 className="font-serif text-2xl font-semibold text-white">
                Experience finishes &amp; material boards in person.
              </h3>
              <p className="text-xs sm:text-sm text-[#dcd6c8] leading-relaxed">
                Visit our Poonamallee studio to explore laminates, veneers, stone cladding samples, modular hardware, and past 3D-to-handover case studies.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={SITE_INFO.phones[0].href}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#e9c888] text-[#1e201b] text-xs font-bold uppercase tracking-[0.15em] hover:bg-white transition-colors"
                >
                  Call {SITE_INFO.phones[0].label}
                </a>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/25 text-white text-xs font-bold uppercase tracking-[0.15em] hover:border-[#e9c888] hover:text-[#e9c888] transition-colors"
                >
                  WhatsApp <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CostEstimator onRequestQuote={() => document.querySelector('form')?.scrollIntoView({ behavior: 'smooth' })} />

      <FaqSection />
    </div>
  );
}
