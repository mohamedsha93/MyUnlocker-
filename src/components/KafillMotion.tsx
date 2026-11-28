import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useInView,
  useReducedMotion,
  AnimatePresence,
} from 'motion/react';
import { ArrowUp, ChevronDown } from 'lucide-react';

const KAFILL_EASE: [number, number, number, number] = [0, 0, 0.3642, 1];

/**
 * Scroll progress track pinned cleanly at the very top edge of the viewport,
 * inspired by kafill.com's `.mil-progress-track` / `.mil-progress`.
 */
export const KafillScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[3px] z-[70] pointer-events-none bg-black/[0.06] dark:bg-white/[0.04]"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left rtl:origin-right bg-gradient-to-r from-[#1C6360] via-[#A0CDCD] to-[#F27457]"
      />
    </div>
  );
};

/**
 * Floating Back-To-Top progress ring matching kafill.com's `.progress-wrap`.
 */
export const KafillBackToTop: React.FC<{ isRtl?: boolean; label?: string }> = ({
  isRtl = false,
  label = 'Back to top',
}) => {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const unsubY = scrollY.on('change', (v) => {
      setVisible(v > 320);
    });
    const unsubProg = scrollYProgress.on('change', (v) => {
      setProgress(v);
    });
    return () => {
      unsubY();
      unsubProg();
    };
  }, [scrollY, scrollYProgress]);

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - Math.min(Math.max(progress, 0), 1));

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label={label}
          onClick={() => window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' })}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.25, ease: KAFILL_EASE }}
          className={`fixed bottom-6 ${isRtl ? 'left-6' : 'right-6'} z-50 w-12 h-12 rounded-full bg-[var(--gsm-surface)]/95 border border-[var(--gsm-border-strong)] text-[var(--gsm-ink)] shadow-2xl flex items-center justify-center hover:border-[#F27457] hover:text-[var(--gsm-coral)] transition-colors backdrop-blur-md group`}
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            className="absolute inset-0 -rotate-90 pointer-events-none"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.12"
              strokeWidth="2.5"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#F27457"
              strokeWidth="2.5"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>
          <ArrowUp className="w-4 h-4 relative z-10 group-hover:-translate-y-0.5 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

/**
 * Scroll-triggered upward reveal animation mirroring kafill.com's `.mil-up` GSAP tween.
 * Compositor-only (`opacity`, `transform`), quick (`0.48s`), triggers once with safe margin.
 */
export const KafillReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.48, delay, ease: KAFILL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Scroll-driven subtle image scale/parallax wrapper mirroring kafill.com's `.mil-scale-img`.
 */
export const KafillParallaxImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fit?: 'cover' | 'contain';
}> = ({ src, alt, className = '', imgClassName = '', fit = 'cover' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1, 1] : [1.0, 1.07]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        style={{ scale }}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} will-change-transform ${imgClassName}`}
      />
    </div>
  );
};

/**
 * Smooth viewport-triggered numeric counter mirroring kafill.com's `.mil-counter`.
 */
export const KafillCounter: React.FC<{
  target: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
  className?: string;
}> = ({ target, suffix = '', prefix = '', durationMs = 1100, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();
  const [value, setValue] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (!isInView) return;
    if (shouldReduceMotion) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / durationMs, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, durationMs, shouldReduceMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
};

/**
 * Smooth accordion disclosure mirroring kafill.com's `.mil-accordion-group`.
 */
export const KafillAccordionItem: React.FC<{
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}> = ({ title, children, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="border-b border-[var(--gsm-border)] last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full py-4 flex items-center justify-between gap-4 text-start group"
      >
        <span className="font-bold text-sm sm:text-base text-[var(--gsm-ink)] group-hover:text-[var(--gsm-coral)] transition-colors">
          {title}
        </span>
        <span
          className={`w-8 h-8 rounded-full border border-[var(--gsm-border-strong)] flex items-center justify-center shrink-0 transition-all duration-200 ${
            open ? 'bg-[#F27457] border-[#F27457] text-[#1B1717] rotate-180' : 'text-[var(--gsm-ink-sec)] group-hover:border-[#F27457]'
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: KAFILL_EASE }}
            className="overflow-hidden"
          >
            <div className="pb-4 text-sm text-[var(--gsm-ink-sec)] leading-relaxed">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
