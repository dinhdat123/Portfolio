import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const PROJECTS = [
  {
    num: '01',
    client: 'VPBank',
    title: 'Chiến dịch booking Fanpage/Group lan truyền sự kiện G-Dragon "Übermensch" World Tour',
    focus: 'Booking Campaign',
    result1: '6,000+ interactions',
    result2: '30+ Posts',
    tags: ['Viral Marketing', 'KOL Booking', 'Social Campaign'],
    accent: '#7C3AED',
    bg: 'from-[#1a0533] to-[#0C0C0C]',
    image: '/projects/gd.jpg',
    stats: [
      { v: '6K+', l: 'Interactions' },
      { v: '100%', l: 'KPI Đạt' },
      { v: '30+', l: 'Fanpage/group posts' },
    ],
  },
  {
    num: '02',
    client: 'Hyundai',
    title: 'Chiến dịch đẩy mạnh sales các dòng xe Hyundai tại thị trường Việt Nam',
    focus: 'Seeding + Booking Campaign',
    result1: '125 posts • 18,000 reacts',
    result2: '2,750 comments',
    tags: ['Seeding', 'Booking', 'Plan Content'],
    accent: '#3B82F6',
    bg: 'from-[#051530] to-[#0C0C0C]',
    image: '/projects/hyundai.png',
    stats: [
      { v: '125', l: 'Posts' },
      { v: '18K', l: 'Reacts' },
      { v: '2K7+', l: 'Comments' },
    ],
  },
  {
    num: '03',
    client: 'FTU',
    title: 'Chiến dịch chạy quảng cáo tuyển sinh cho khóa vừa học vừa làm',
    focus: 'Performance Ads',
    result1: '100% KPI — 3,000+ clicks',
    result2: '300+ Quality Leads',
    tags: ['Facebook Ads', 'Google Ads', 'Report campaign',],
    accent: '#F97316',
    bg: 'from-[#1a0805] to-[#0C0C0C]',
    image: '/projects/ftu.png',
    stats: [
      { v: '3K+', l: 'Clicks' },
      { v: '300+', l: 'Quality Leads' },
      { v: '100%', l: 'KPI cam kết' },
    ],
  },
  {
    num: '04',
    client: 'Vietcredit',
    title: 'Chiến dịch seeding đẩy mạnh nhận diện thương hiệu và các dịch vụ vay',
    focus: 'Seeding Campaign',
    result1: '100% KPI - 30 Posts',
    result2: '600 Comments',
    tags: ['Create content', 'Direction Content', 'Seeding Groups'],
    accent: '#EC4899',
    bg: 'from-[#2d0a1d] to-[#0C0C0C]',
    image: '/projects/vc.jpg',
    stats: [
      { v: '30', l: 'Posts' },
      { v: '600', l: 'Comments' },
      { v: '100%', l: 'KPI Đạt' },
    ],
  },
  {
    num: '05',
    client: 'ABBank',
    title: 'Chiến dịch seeding + booking Fanpage/Group đẩy mạnh tin tức & dịch vụ ABBank',
    focus: 'Seeding + Booking Campaign',
    result1: '1K+ Interactions',
    result2: '300+ Comments',
    tags: ['Create Content', 'Seeding', 'Booking'],
    accent: '#10B981',
    bg: 'from-[#061f16] to-[#0C0C0C]',
    image: '/projects/abb.png',
    stats: [
      { v: '1K+', l: 'Interactions' },
      { v: '15+', l: 'Posts' },
      { v: '300+', l: 'Comments' },
    ],
  },
  {
    num: '06',
    client: 'VIS',
    title: 'Chiến dịch đẩy mạnh thương hiệu xếp hạng VIS Rating',
    focus: 'Ads + Seeding Campaign',
    result1: '300K+ Reaches',
    result2: '4K+ Engagemnets',
    tags: ['Create Content', 'Seeding', 'Performance Ads'],
    accent: '#F59E0B',
    bg: 'from-[#241705] to-[#0C0C0C]',
    image: '/projects/VIS.png',
    stats: [
      { v: '300K+', l: 'Reaches' },
      { v: '4K+', l: 'Engagemnets' },
      { v: '600+', l: 'Comments' },
    ],
  },
  {
    num: '07',
    client: 'TCL',
    title: 'Chiến dịch seeding đẩy mạnh thương hiệu và sản phẩm TCL',
    focus: 'Seeding Campaign',
    result1: '6K+ Comments',
    result2: '5.5K+ Reactions',
    tags: ['Create Content', 'Seeding', 'Booking', 'Report Campaign'],
    accent: '#06B6D4',
    bg: 'from-[#051c1f] to-[#0C0C0C]',
    image: '/projects/tcl.webp',
    stats: [
      { v: '6K+', l: 'Comments' },
      { v: '5K5+', l: 'Reactions' },
      { v: '30+', l: 'Posts' },
    ],
  },
  {
    num: '08',
    client: "Moovtek",
    title: 'Chiến dịch booking Bùi Công Nam đại diện thương hiệu xe ghép Moovtek',
    focus: 'Booking Campaign',
    result1: '2M+ Reach',
    result2: '1M+ Interaction',
    tags: ['Deal giá hợp tác', 'Booking Bùi Công Nam', 'Content Planning'],
    accent: '#6366F1',
    bg: 'from-[#12123d] to-[#0C0C0C]',
    image: '/projects/bcn.jpg',
    stats: [
      { v: '2M+', l: 'Reaches' },
      { v: '1M+', l: 'Interaction' },
      { v: '100%', l: 'KPI Đạt' },
    ],
  },
  {
    num: '09',
    client: 'VBI',
    title: 'Chiến dịch seeding đẩy mạnh các dịch vụ VBI',
    focus: 'Seeding Campaign',
    result1: '900+ Comments',
    result2: '20+ Post',
    tags: ['Content Planning', 'Seeding', 'Create Content'],
    accent: '#EF4444',
    bg: 'from-[#210808] to-[#0C0C0C]',
    image: '/projects/vbi.png',
    stats: [
      { v: '900+', l: 'Comments' },
      { v: '20+ Post', l: 'Posts' },
      { v: '100%', l: 'KPI đạt' },
    ],
  },
  {
    num: '10',
    client: 'FPT',
    title: 'Chiến dịch seeding đẩy mạnh sự kiện đại hội cổ đông FPT',
    focus: 'Seeding Campaign',
    result1: '5K+ Reactions',
    result2: '700+ Comments',
    tags: ['Content Planning', 'Seeding', 'Create Content'],
    accent: '#84CC16',
    bg: 'from-[#152405] to-[#0C0C0C]',
    image: '/projects/fpt.webp',
    stats: [
      { v: '700+', l: 'Comments' },
      { v: '5K+', l: 'Reactions' },
      { v: '30+', l: 'Posts' },
    ],
  },
];

interface Props {
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

export default function Projects({ onHoverStart, onHoverEnd }: Props) {
  return (
    <section id="projects" className="relative py-24 px-6 md:px-16 lg:px-24 bg-[#0C0C0C]">
      {/* Header */}
      <div className="flex items-end justify-between mb-20">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="h-[1px] w-6 bg-[#7C3AED]" />
            <span className="text-[11px] tracking-[0.4em] uppercase text-[#7C3AED]">
              Projects
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black leading-none tracking-tight hero-heading">
            Dự án nổi bật
          </h2>
        </div>
      </div>

      {/* Sticky stack */}
      <div className="space-y-8">
        {PROJECTS.map((p, i) => (
          <motion.div
            key={p.num}
            className="sticky-card"
            style={{ top: `${100 + i * 28}px` }}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={onHoverStart}
            onMouseLeave={onHoverEnd}
          >
            <div
              className={`relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br ${p.bg} border border-white/[0.06] p-8 md:p-0 flex flex-col md:flex-row`}
              style={{
                boxShadow: `0 32px 80px ${p.accent}15`,
              }}
            >
              {/* Content Side */}
              <div className="flex-1 p-8 md:p-12 flex flex-col justify-between order-2 md:order-1">
                <div>
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <span
                        className="text-4xl md:text-6xl font-black"
                        style={{ color: `${p.accent}30` }}
                      >
                        {p.num}
                      </span>
                      <div>
                        <p
                          className="text-[10px] font-bold tracking-[0.35em] uppercase mb-1"
                          style={{ color: p.accent }}
                        >
                          {p.client}
                        </p>
                        <h3 className="text-xl md:text-3xl font-bold text-[#BBCCD7] leading-tight">
                          {p.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-3 mb-8">
                    {p.stats.map(({ v, l }) => (
                      <div
                        key={l}
                        className="rounded-2xl p-3 md:p-5 text-center"
                        style={{ background: `${p.accent}10`, border: `1px solid ${p.accent}20` }}
                      >
                        <p className="text-xl md:text-2xl font-black text-[#BBCCD7]">{v}</p>
                        <p className="text-[8px] md:text-[9px] tracking-widest uppercase text-[#646973] mt-1">{l}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom */}
                <div className="flex flex-col gap-6">
                  <div>
                    <p className="text-[#BBCCD7]/80 text-sm md:text-base font-light">{p.result1}</p>
                    <p className="text-[#646973] text-sm font-light">{p.result2}</p>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full"
                        style={{
                          background: `${p.accent}15`,
                          color: p.accent,
                          border: `1px solid ${p.accent}30`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Image Side */}
              <div className="md:w-[45%] h-64 md:h-auto relative overflow-hidden order-1 md:order-2 group/img">
                <motion.div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover/img:scale-110"
                  style={{
                    backgroundImage: `url(${p.image})`,
                    backgroundColor: `${p.accent}20`
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />

                {/* Focus badge - now on image for mobile, or top right for desktop */}
                <div
                  className="absolute top-6 right-6 md:top-8 md:right-8 text-[9px] font-bold tracking-[0.3em] uppercase px-3 py-1.5 rounded-full z-10"
                  style={{
                    background: `${p.accent}80`,
                    color: '#FFF',
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${p.accent}`,
                  }}
                >
                  {p.focus}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
