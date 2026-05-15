import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function MouseGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed z-[1] top-0 left-0"
      animate={{ x: pos.x - 300, y: pos.y - 300 }}
      transition={{ type: 'spring', damping: 30, stiffness: 80, mass: 1.5 }}
    >
      <div
        className="w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, rgba(59,130,246,0.08) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
    </motion.div>
  );
}
