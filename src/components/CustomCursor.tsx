import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  variant: 'default' | 'hover';
}

export default function CustomCursor({ variant }: Props) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [dotPos, setDotPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const moveDot = (e: MouseEvent) => setDotPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move);
    window.addEventListener('mousemove', moveDot);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousemove', moveDot);
    };
  }, []);

  const isHover = variant === 'hover';

  return (
    <>
      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[999] hidden md:flex items-center justify-center"
        animate={{
          x: pos.x - (isHover ? 36 : 18),
          y: pos.y - (isHover ? 36 : 18),
          width: isHover ? 72 : 36,
          height: isHover ? 72 : 36,
          borderColor: isHover ? 'rgba(124,58,237,0.8)' : 'rgba(187,204,215,0.5)',
          backgroundColor: isHover ? 'rgba(124,58,237,0.1)' : 'transparent',
        }}
        transition={{ type: 'spring', damping: 22, stiffness: 180, mass: 0.5 }}
        style={{ border: '1.5px solid' }}
      >
        {isHover && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[9px] font-bold uppercase tracking-widest text-[#BBCCD7]"
          >
            View
          </motion.span>
        )}
      </motion.div>

      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 w-[6px] h-[6px] bg-[#7C3AED] rounded-full pointer-events-none z-[1000] hidden md:block"
        animate={{ x: dotPos.x - 3, y: dotPos.y - 3 }}
        transition={{ type: 'spring', damping: 40, stiffness: 600, mass: 0.05 }}
      />
    </>
  );
}
