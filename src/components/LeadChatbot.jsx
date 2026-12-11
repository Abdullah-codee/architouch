import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles, CheckCircle2, MessageCircle } from 'lucide-react';

const PROJECT_TYPES = ['Home Interiors', 'Modular Kitchen', 'Home Renovation', 'Commercial / Office'];
const SIZES = ['1–2 BHK', '3 BHK / Villa', 'Office / Retail', 'Full Construction'];

export default function LeadChatbot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ type: '', size: '', name: '', phone: '' });

  const waHref = `https://wa.me/919087333356?text=${encodeURIComponent(
    `Hi The Architouch! New Consultation Lead:\n• Name: ${data.name}\n• Phone: ${data.phone}\n• Service: ${data.type}\n• Scope: ${data.size}`
  )}`;

  const reset = () => {
    setStep(1);
    setData({ type: '', size: '', name: '', phone: '' });
  };

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[360px] max-w-[360px] rounded-3xl bg-white border border-[#dfd7c8] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#1c1917] to-[#342f2a] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#c9a86a] text-[#1c1917] flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold leading-tight">Architouch Design Assistant</div>
                  <div className="text-[11px] text-[#e5cfa4]">Instant Quote &amp; Site Visit</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 bg-[#faf8f4] space-y-4 text-sm">
              {step === 1 && (
                <div className="space-y-3">
                  <div className="p-3.5 rounded-2xl bg-white border border-[#e5dfd3] text-[#1c1917] text-xs leading-relaxed">
                    Welcome to <strong>The Architouch</strong>! What are you planning in Chennai?
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {PROJECT_TYPES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => { setData((d) => ({ ...d, type: t })); setStep(2); }}
                        className="px-3 py-2.5 rounded-xl bg-white border border-[#dfd7c8] text-xs font-semibold text-[#1c1917] hover:border-[#9c783b] hover:bg-[#f5efe3] transition-colors text-left cursor-pointer"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-3">
                  <div className="p-3.5 rounded-2xl bg-white border border-[#e5dfd3] text-[#1c1917] text-xs">
                    Great choice (<strong>{data.type}</strong>). What is your space size?
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {SIZES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => { setData((d) => ({ ...d, size: s })); setStep(3); }}
                        className="px-3 py-2.5 rounded-xl bg-white border border-[#dfd7c8] text-xs font-semibold text-[#1c1917] hover:border-[#9c783b] hover:bg-[#f5efe3] transition-colors text-left cursor-pointer"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <form
                  onSubmit={(e) => { e.preventDefault(); setStep(4); }}
                  className="space-y-3"
                >
                  <div className="p-3.5 rounded-2xl bg-white border border-[#e5dfd3] text-[#1c1917] text-xs">
                    Share your name &amp; phone to get an instant cost estimate &amp; free architect callback:
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={data.name}
                    onChange={(e) => setData((d) => ({ ...d, name: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#dfd7c8] text-xs text-[#1c1917] focus:outline-none focus:border-[#9c783b]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Mobile / WhatsApp Number *"
                    value={data.phone}
                    onChange={(e) => setData((d) => ({ ...d, phone: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#dfd7c8] text-xs text-[#1c1917] focus:outline-none focus:border-[#9c783b]"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#9c783b] text-white text-xs font-bold hover:bg-[#82612c] cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" /> Get Free Estimate
                  </button>
                </form>
              )}

              {step === 4 && (
                <div className="text-center py-3 space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <div className="font-serif text-xl font-semibold text-[#1c1917]">
                    Thank you, {data.name}!
                  </div>
                  <p className="text-xs text-[#57534e]">
                    Our Chennai design team received your {data.type} ({data.size}) enquiry. Tap below to send directly on WhatsApp for priority callback:
                  </p>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500"
                  >
                    <MessageCircle className="w-4 h-4" /> Send Lead on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="text-xs text-[#8f6c32] underline cursor-pointer"
                  >
                    Start new enquiry
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button (Bottom-Right: Chat with Us + Animated Official WhatsApp Icon) */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="relative inline-flex items-center gap-2.5 px-4 h-12 rounded-full bg-[#25D366] text-white text-xs font-bold shadow-xl hover:bg-[#1ebe5d] hover:scale-105 transition-all cursor-pointer"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping [animation-duration:2.8s] pointer-events-none" />
        <motion.svg
          viewBox="0 0 32 32"
          animate={{ scale: [1, 1.14, 1], rotate: [0, -6, 6, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2.6, ease: 'easeInOut' }}
          className="relative z-10 w-5 h-5 fill-current shrink-0"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.615 4.648 1.781 6.672L2.56 29.44l6.944-1.821A13.28 13.28 0 0 0 16.004 29.333C23.367 29.333 29.34 23.36 29.34 16S23.367 2.667 16.004 2.667zm0 24.442c-2.104 0-4.167-.565-5.963-1.635l-.428-.254-4.12 1.08 1.1-4.016-.279-.443a11.067 11.067 0 0 1-1.693-5.841c0-6.115 4.974-11.089 11.09-11.089 6.115 0 11.089 4.974 11.089 11.089 0 6.115-4.974 11.109-11.09 11.109zm6.082-8.308c-.333-.167-1.971-.973-2.276-1.084-.306-.111-.528-.167-.75.167-.222.333-.861 1.084-1.055 1.306-.195.222-.389.25-.722.083-.333-.167-1.407-.519-2.68-1.654-.991-.884-1.66-1.975-1.855-2.308-.194-.333-.021-.513.146-.679.15-.149.333-.389.5-.583.167-.195.222-.334.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.271-.65-.546-.562-.75-.572-.194-.01-.417-.012-.639-.012-.222 0-.583.083-.889.417-.305.333-1.167 1.139-1.167 2.778 0 1.639 1.195 3.223 1.361 3.445.167.222 2.35 3.589 5.694 5.033.796.344 1.417.549 1.901.703.798.254 1.525.218 2.099.132.64-.096 1.971-.806 2.249-1.584.278-.778.278-1.445.195-1.584-.083-.139-.306-.222-.639-.389z" />
        </motion.svg>
        <span className="relative z-10">Chat with Us</span>
      </button>
    </div>
  );
}
