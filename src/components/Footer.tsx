import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Award, Trophy } from 'lucide-react';

interface Props {
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

export default function Footer({ onHoverStart, onHoverEnd }: Props) {
  return (
    <footer id="contact" className="relative bg-[#0C0C0C] pt-8 pb-12 px-6 md:px-16 lg:px-24 overflow-hidden">
      {/* Top border */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#7C3AED]/40 to-transparent mb-20" />

      {/* Awards */}
      <div className="flex flex-wrap gap-4 mb-20 justify-center md:justify-start">
        {[
          { icon: Award, label: 'Nhân viên cống hiến 2025', color: '#F97316' },
          { icon: Award, label: 'Giải ba bóng đá tập đoàn Vega 2026', color: '#7C3AED' },
          { icon: Award, label: 'Giải ba văn nghệ Teambuiding 2025', color: '#16f929ff' },
          { icon: Award, label: 'Giải nhất văn nghệ Teambuiding 2024', color: '#91172bff' },
        ].map(({ icon: Icon, label, color }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 glass rounded-full px-5 py-3"
          >
            <Icon size={16} style={{ color }} />
            <span className="text-xs font-semibold tracking-wider text-[#BBCCD7]/80">{label}</span>
          </motion.div>
        ))}
      </div>

      {/* Big CTA */}
      <div className="text-center mb-20">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[10px] tracking-[0.5em] uppercase text-[#646973] mb-8"
        >
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tight leading-none hero-heading mb-10"
        >
          CONTACT ME
        </motion.h2>
      </div>

      {/* Contact info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
          { icon: Phone, label: 'Phone', value: '0982 129 125', href: 'tel:0982129125' },
          { icon: Mail, label: 'Email', value: 'dinhdat.forwork@gmail.com', href: 'mailto:dinhdat.forwork@gmail.com' },
          { icon: MapPin, label: 'Location', value: 'Hoài Đức, Hà Nội', href: '#' },
        ].map(({ icon: Icon, label, value, href }) => (
          <motion.a
            key={label}
            href={href}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onMouseEnter={onHoverStart}
            onMouseLeave={onHoverEnd}
            className="group glass rounded-2xl p-6 flex items-center gap-4 hover:border-[#7C3AED]/30 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/10 flex items-center justify-center group-hover:bg-[#7C3AED]/20 transition-colors">
              <Icon size={18} className="text-[#7C3AED]" />
            </div>
            <div>
              <p className="text-[10px] tracking-widest uppercase text-[#646973] mb-0.5">{label}</p>
              <p className="text-sm font-medium text-[#BBCCD7]">{value}</p>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.04]">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#646973]/50">
          Nguyễn Đình Đạt © 2026. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
