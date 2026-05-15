import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { Zap } from 'lucide-react';

const links = ['About', 'Services', 'Projects', 'Contact'];

interface Props {
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

export default function Navbar({ onHoverStart, onHoverEnd }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40));

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-12 py-5"
    >
      {/* Logo */}
      <motion.a
        href="#"
        className="text-[#BBCCD7] font-bold text-sm tracking-[0.2em] uppercase"
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
      >
        DAT NGUYEN<span className="text-[#7C3AED]">.</span>
      </motion.a>

      {/* Center pill nav */}
      <div
        className={`hidden md:flex rounded-full px-6 py-2.5 gap-7 transition-all duration-500 ${scrolled ? 'glass' : 'bg-transparent'
          }`}
      >
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onMouseEnter={onHoverStart}
            onMouseLeave={onHoverEnd}
            className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#646973] hover:text-[#BBCCD7] transition-colors duration-300"
          >
            {link}
          </a>
        ))}
      </div>

      {/* Available badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-center gap-2 glass rounded-full px-4 py-2"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-green" />
        <span className="text-[10px] font-medium tracking-wider text-[#BBCCD7]/80 hidden sm:inline">
          Available for 2026 Projects
        </span>
      </motion.div>
    </motion.nav>
  );
}
