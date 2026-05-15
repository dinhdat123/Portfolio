import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SERVICES = [
  {
    num: '01',
    title: 'Performance Advertising',
    sub: 'Thiết lập, tối ưu quảng cáo Facebook / Google / TikTok',
    tags: ['Meta Ads', 'Google Ads', 'TikTok Ads'],
  },
  {
    num: '02',
    title: 'Booking Social',
    sub: 'Đề xuất, liên hệ, trao đổi deal giá, lên kế hoạch các chiến dịch booking',
    tags: ['KOLs/KOCs', 'Fanpage/Group', 'Báo chí'],
  },
  {
    num: '03',
    title: 'Content Creation',
    sub: 'Lên kế hoạch, đề xuất định hướng và sản xuất nội dung',
    tags: ['Content Planning', 'Create Content', 'Edit Content'],
  },
  {
    num: '04',
    title: 'Seeding Social',
    sub: 'Tạo nội dung seeding, đề xuất seeding, thực hiện seeding',
    tags: ['Seeding content', 'Content direction', 'Create seeding content'],
  },
  {
    num: '05',
    title: 'Social Management',
    sub: 'Quản lý các nền tảng mạng xã hội Page/Group/Tiktok, tài khoản quảng cáo, BM...',
    tags: ['Social Management', 'BM Management', 'Ads Account Management'],
  },
  {
    num: '06',
    title: 'Tối ưu và tự động hóa',
    sub: 'Ứng dụng AI tối ưu workflow, dùng tool tự động thu thập và tổng hợp dữ liệu',
    tags: ['AI', 'Automation'],
  },
  {
    num: '07',
    title: 'Phân tích dữ liệu và làm báo cáo',
    sub: 'Phân tích số liệu, nghiên cứu và làm báo cáo phục vụ cho các chiến dịch',
    tags: ['Research', 'Data Analysis', 'Report'],
  },
];

interface Props {
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

export default function Services({ onHoverStart, onHoverEnd }: Props) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, []);

  return (
    <section
      id="services"
      className="relative bg-[#F5F4F0] text-[#0C0C0C] rounded-t-[3rem] py-24 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Top label */}
      <div className="flex items-center justify-between mb-16">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="h-[1px] w-6 bg-[#7C3AED]" />
            <span className="text-[11px] tracking-[0.4em] uppercase text-[#7C3AED] font-semibold">
              Skills
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-[#0C0C0C] leading-tight tracking-tight">
            Personal Skills
          </h2>
        </div>
      </div>

      {/* Service list */}
      <div className="space-y-0">
        {SERVICES.map((svc, i) => (
          <motion.div
            key={svc.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => { setHovered(i); onHoverStart(); }}
            onMouseLeave={() => { setHovered(null); onHoverEnd(); }}
            className="group relative border-t border-[#0C0C0C]/10 py-8 flex items-center justify-between cursor-none overflow-hidden"
          >
            {/* Hover fill */}
            <motion.div
              className="absolute inset-0 bg-[#0C0C0C] rounded-xl -z-0"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: hovered === i ? 1 : 0 }}
              style={{ originX: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />

            <div className="relative z-10 flex items-center gap-8 md:gap-16">
              <span
                className="text-2xl md:text-3xl font-black transition-colors duration-300"
                style={{ color: hovered === i ? '#7C3AED' : '#0C0C0C30' }}
              >
                {svc.num}
              </span>
              <div>
                <h3
                  className="text-xl md:text-3xl font-bold transition-colors duration-300"
                  style={{ color: hovered === i ? '#F5F4F0' : '#0C0C0C' }}
                >
                  {svc.title}
                </h3>
                <p
                  className="text-xs md:text-sm font-light mt-1 transition-colors duration-300"
                  style={{ color: hovered === i ? '#BBCCD7' : '#0C0C0C60' }}
                >
                  {svc.sub}
                </p>
              </div>
            </div>

            <div className="relative z-10 hidden md:flex gap-2 flex-wrap justify-end max-w-xs">
              {svc.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full transition-all duration-300"
                  style={{
                    background: hovered === i ? 'rgba(124,58,237,0.2)' : '#0C0C0C08',
                    color: hovered === i ? '#BBCCD7' : '#0C0C0C50',
                    border: `1px solid ${hovered === i ? '#7C3AED40' : '#0C0C0C15'}`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
        <div className="border-t border-[#0C0C0C]/10" />
      </div>
    </section>
  );
}
