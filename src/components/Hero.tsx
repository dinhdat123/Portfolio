import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface Props {
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

const TechBadge = ({
  label,
  emoji,
  className,
  delay = 0,
}: {
  label: string;
  emoji: string;
  className: string;
  delay?: number;
}) => (
  <motion.div
    className={`absolute glass-strong rounded-2xl px-3 py-2 flex items-center gap-2 z-20 ${className}`}
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
    transition={{
      opacity: { delay, duration: 0.5 },
      scale: { delay, duration: 0.5 },
      y: { delay: delay + 0.5, duration: 3 + delay, repeat: Infinity, ease: 'easeInOut' },
    }}
  >
    <span className="text-sm leading-none">{emoji}</span>
    <span className="text-[10px] font-semibold tracking-widest uppercase text-[#BBCCD7]/70 whitespace-nowrap">
      {label}
    </span>
  </motion.div>
);

const PullUp = ({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) => {
  const words = text.split(' ');
  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.1, delay: delay + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block mr-[0.15em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

export default function Hero({ onHoverStart, onHoverEnd }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  // Scroll fade
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const heroY = useTransform(scrollY, [0, 500], [0, 80]);

  // Magnet effect — useMotionValue for smooth spring
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.8 });
  const springY = useSpring(my, { stiffness: 120, damping: 18, mass: 0.8 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = portraitRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    mx.set((e.clientX - cx) * 0.15);
    my.set((e.clientY - cy) * 0.15);
  };

  const handleMouseLeave = () => { mx.set(0); my.set(0); };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(124,58,237,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.05) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />
      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none z-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, #0C0C0C 100%)' }} />

      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative z-10 flex flex-col flex-1 px-6 md:px-16 lg:px-24 pt-28 pb-16"
      >
        {/* Top eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="flex items-center gap-3 mb-10 md:mb-14"
        >
          <div className="h-[1px] w-10 bg-[#7C3AED]" />
          <span className="text-[10px] font-semibold tracking-[0.4em] uppercase text-[#7C3AED]">
            Digital Marketing Specialist
          </span>
        </motion.div>

        {/* Three-column layout */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">

          {/* LEFT — Heading */}
          <div className="lg:col-span-5 space-y-5">
            <h1 className="text-[18vw] sm:text-[14vw] md:text-[11vw] lg:text-[9vw] xl:text-[8vw] font-black leading-[0.85] tracking-[-0.04em] overflow-hidden">
              <span className="block"><PullUp text="HI," className="hero-heading" delay={0.4} /></span>
              <span className="block"><PullUp text="I'M" className="hero-heading" delay={0.52} /></span>
              <span className="block"><PullUp text="DAT." className="hero-heading" delay={0.64} /></span>
            </h1>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-px w-full bg-gradient-to-r from-[#7C3AED] via-[#3B82F6]/40 to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.7 }}
              className="text-sm md:text-base lg:text-lg font-semibold tracking-[0.28em] uppercase text-[#646973]"
            >
              THE PERFORMANCE ARCHITECT
            </motion.p>

            {/* Stats mini-grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="grid grid-cols-2 gap-3 pt-2"
            >
              {[
                { v: '2', l: 'Years Exp.' },
                { v: '50+', l: 'Successful Campaigns' },
                { v: '10M+', l: 'Total Reach' },
                { v: '100K+', l: 'Organic Engagements' },
              ].map(({ v, l }) => (
                <div key={l} className="glass rounded-xl p-3 text-center">
                  <p className="text-xl md:text-2xl font-black text-[#BBCCD7]">{v}</p>
                  <p className="text-[9px] font-medium tracking-widest uppercase text-[#646973] mt-0.5">{l}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* CENTER — Portrait */}
          <div className="lg:col-span-4 flex justify-center order-first lg:order-none">
            <div className="relative" ref={portraitRef}>
              {/* Floating badges */}
              <TechBadge label="Performance" emoji="✨" className="-top-5 -left-6" delay={1.5} />
              <TechBadge label="Content" emoji="✨" className="-top-3 -right-4" delay={1.7} />
              <TechBadge label="Seeding" emoji="✨" className="-bottom-3 -left-5" delay={1.9} />
              <TechBadge label="Booking" emoji="✨" className="-bottom-6 -right-3" delay={2.1} />

              {/* Spinning sparkle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-4 left-1/2 -translate-x-1/2 z-30"
              >
                <Sparkles size={22} style={{ color: '#7C3AED' }} />
              </motion.div>

              {/* Glass frame with glow border */}
              <motion.div
                className="relative rounded-[2.5rem] p-[3px]"
                style={{
                  x: springX,
                  y: springY,
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.6) 0%, rgba(59,130,246,0.2) 50%, rgba(249,115,22,0.3) 100%)',
                  boxShadow: '0 0 60px rgba(124,58,237,0.25), 0 0 120px rgba(59,130,246,0.1)',
                }}
                initial={{ opacity: 0, scale: 0.85, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="rounded-[2.4rem] overflow-hidden bg-[#141414] p-1.5">
                  <img
                    src="/dat.png"
                    alt="Nguyễn Đình Đạt — Performance Architect"
                    className="w-[200px] sm:w-[240px] md:w-[280px] lg:w-[300px] xl:w-[320px] h-[280px] sm:h-[340px] md:h-[390px] lg:h-[420px] xl:h-[450px] object-cover object-top rounded-[2rem]"
                    loading="eager"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* RIGHT — Tagline + CTA */}
          <div className="lg:col-span-3 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              className="space-y-4"
            >
              <p className="text-xs tracking-[0.3em] uppercase text-[#646973]">Tagline</p>
              <p className="text-sm md:text-base font-light leading-relaxed tagline-glow text-[#BBCCD7]/90">
                <span className="text-[#BBCCD7] font-semibold">Chỉ số là cam kết </span> -{' '}
                <span className="text-[#7C3AED] font-medium"> Giá trị thực mới là đích đến </span>.
              </p>
            </motion.div>

            {/* Tool icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="flex flex-wrap gap-2"
            >
              {['📘 Meta', '📊 Google', ' 🎵 TikTok', ' 🌐 AI Tools', ' 📈 Data Studio', ' 💼 Excel/Sheet/Word/Doc/PPT...', ' ⚡ Canva', ' 🎬 Capcut', 'More...'].map((t) => (
                <span key={t} className="glass rounded-full px-3 py-1.5 text-[10px] font-semibold tracking-wider text-[#BBCCD7]/60">
                  {t}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pt-6 border-t border-white/[0.05]"
        >
          <p className="text-xs md:text-sm text-[#646973] font-light leading-relaxed">
            <span className="text-[10px] font-semibold tracking-[0.4em] uppercase text-[#7C3AED]">
              Education
            </span>
            <br className="hidden sm:block" />
            Software Engineer{' '}
            <span className="text-[#BBCCD7]">· FPT University</span>.
            <br className="hidden sm:block" />
            {' '}Tốt nghiệp cử nhân
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 opacity-30"
      >
        <span className="text-[13px] tracking-[0.4em] uppercase text-[#BBCCD7]">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#7C3AED] to-transparent" />
      </motion.div>
    </section>
  );
}
