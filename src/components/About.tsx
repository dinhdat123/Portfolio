import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const CHAR_TEXT =
  'Tôi là một Marketer bước ra từ thế giới dữ liệu của công nghệ thông tin. Sự kết hợp giữa logic   hệ thống và sự nhạy bén với thị trường đã tạo nên tư duy làm nghề khác biệt của tôi.' +
  ' Với hơn 2năm kinh nghiệm thực chiến tại Agency, tôi có khả năng quản trị toàn diện chiến dịch từ khâu   định hình ý tưởng đến thực thi cốt lõi.' +
  ' Tôi tự tin vào năng lực chuyển hóa những số liệu khô      khan thành các chiến dịch sáng tạo, tối ưu hóa hiệu quả và mang lại giá trị tăng trưởng thực tế   cho doanh nghiệp.';

function ScrollReveal({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.25'],
  });

  const chars = text.split('');
  return (
    <p
      ref={ref}
      className="text-lg md:text-xl lg:text-2xl leading-relaxed font-light"
    >
      {chars.map((char, i) => {
        const start = i / chars.length;
        const end = start + 1.5 / chars.length;
        return (
          <AnimChar
            key={i}
            char={char}
            progress={scrollYProgress}
            range={[start, Math.min(end, 1)]}
          />
        );
      })}
    </p>
  );
}

function AnimChar({
  char,
  progress,
  range,
}: {
  char: string;
  progress: any;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.08, 1]);
  const color = useTransform(
    progress,
    range,
    ['#646973', '#BBCCD7']
  );
  return (
    <motion.span style={{ opacity, color }} className="inline-block whitespace-pre-wrap">
      {char}
    </motion.span>
  );
}

const ICONS = [
  { emoji: '🎯', label: 'Logic', pos: 'top-8 left-8' },
  { emoji: '🚀', label: 'Growth', pos: 'top-8 right-8' },
  { emoji: '⚡', label: 'AI Chip', pos: 'bottom-8 left-8' },
  { emoji: '📣', label: 'Reach', pos: 'bottom-8 right-8' },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6 md:px-16 lg:px-24 overflow-hidden">
      {/* Corner decorative icons */}
      {ICONS.map(({ emoji, label, pos }) => (
        <motion.div
          key={label}
          className={`absolute ${pos} glass rounded-2xl p-4 text-3xl hidden lg:flex items-center justify-center float-icon z-10`}
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {emoji}
        </motion.div>
      ))}

      <div className="max-w-5xl mx-auto">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="h-[1px] w-8 bg-[#7C3AED]" />
          <span className="text-[11px] tracking-[0.4em] uppercase text-[#7C3AED]">
            About me
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-6xl lg:text-7xl font-black mb-16 leading-[0.95] tracking-[-0.02em]"
        >
          <span className="hero-heading">Logic meets</span>
          <br />
          <span className="text-[#7C3AED]">Creativity.</span>
        </motion.h2>

        {/* Scroll reveal text */}
        <div className="mb-20">
          <ScrollReveal text={CHAR_TEXT} />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '2+', label: 'Experience' },
            { value: '50+', label: 'Successful Campaigns' },
            { value: '10M+', label: 'Total Reach' },
            { value: '100K+', label: 'Organic Engagements' },
          ].map(({ value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass rounded-2xl p-6 text-center group hover:border-[#7C3AED]/30 transition-all duration-300"
            >
              <p className="text-3xl md:text-4xl font-black text-[#BBCCD7] mb-1">{value}</p>
              <p className="text-[10px] tracking-widest uppercase text-[#646973]">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
