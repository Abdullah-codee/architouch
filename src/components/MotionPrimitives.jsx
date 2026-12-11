import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0%' }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#9c783b] via-[#e9c888] to-[#9c783b] z-[55] pointer-events-none"
    />
  );
}

export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ImageReveal({
  src,
  alt,
  delay = 0,
  aspect = '',
  className = '',
  imgClassName = '',
  loading = 'lazy',
}) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 1.05, delay, ease: [0.76, 0, 0.24, 1] }}
      className={`relative overflow-hidden bg-[#ede6da] ${aspect} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </motion.div>
  );
}

export function CountUpStat({ target, suffix = '', prefix = '', decimals = 0, duration = 1200 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, duration]);

  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <Reveal className={align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      {eyebrow && (
        <div className={`inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#6e6a61] mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
          <span>{eyebrow}</span>
          <span className="w-8 h-px bg-[#b8b0a2]" />
        </div>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1e201b] leading-[1.08]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-[#5c5951] leading-relaxed">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
