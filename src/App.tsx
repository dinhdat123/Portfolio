import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Lenis from 'lenis';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Footer from './components/Footer';
import MouseGlow from './components/MouseGlow';

export default function App() {
  const [cursorVariant, setCursorVariant] = useState<'default' | 'hover'>('default');
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  const onHoverStart = () => setCursorVariant('hover');
  const onHoverEnd = () => setCursorVariant('default');

  return (
    <div className="relative bg-[#0C0C0C] text-[#BBCCD7] overflow-x-hidden min-h-screen font-['Kanit',sans-serif]">
      {/* Global noise overlay */}
      <div className="noise-overlay fixed inset-0 pointer-events-none z-[200] opacity-[0.03] mix-blend-overlay" />

      {/* Mouse glow */}
      <MouseGlow />

      {/* Custom cursor */}
      <CustomCursor variant={cursorVariant} />

      {/* Nav */}
      <Navbar onHoverStart={onHoverStart} onHoverEnd={onHoverEnd} />

      {/* Sections */}
      <main>
        <Hero onHoverStart={onHoverStart} onHoverEnd={onHoverEnd} />
        <Marquee />
        <About />
        <Services onHoverStart={onHoverStart} onHoverEnd={onHoverEnd} />
        <Projects onHoverStart={onHoverStart} onHoverEnd={onHoverEnd} />
        <Footer onHoverStart={onHoverStart} onHoverEnd={onHoverEnd} />
      </main>
    </div>
  );
}
