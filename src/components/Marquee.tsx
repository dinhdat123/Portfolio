const ROW_1 = [
  { icon: '📘', label: 'FPT Telecom' },
  { icon: '🏦', label: 'MBBank' },
  { icon: '💳', label: 'VPBank' },
  { icon: '🎓', label: 'FTU' },
  { icon: '♊', label: 'VietinBank' },
  { icon: '📊', label: 'PGBank' },
  { icon: '🐍', label: 'ABBank' },
  { icon: '🏫', label: 'Wellspring' },
  { icon: '🚗', label: 'Hyundai' },
  { icon: '🎓', label: 'NEU' },
];

const ROW_2 = [
  { icon: '📈', label: 'Agribank' },
  { icon: '🎯', label: 'Moovtek' },
  { icon: '🔥', label: 'FLC' },
  { icon: '🏠', label: 'HEID' },
  { icon: '💡', label: 'TCL' },
  { icon: '📱', label: 'LPBank' },
  { icon: '💰', label: 'Vietcredit' },
  { icon: '⚡', label: 'Greenlynk' },
  { icon: '🌐', label: 'Monitaz' },
  { icon: '🏆', label: 'Nissan' },
];

const MarqueeItem = ({ icon, label }: { icon: string; label: string }) => (
  <div className="flex items-center gap-2.5 glass rounded-full px-5 py-2.5 mx-3 shrink-0">
    <span className="text-lg leading-none">{icon}</span>
    <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#BBCCD7]/70 whitespace-nowrap">
      {label}
    </span>
  </div>
);

export default function Marquee() {
  const doubled1 = [...ROW_1, ...ROW_1];
  const doubled2 = [...ROW_2, ...ROW_2];

  return (
    <section className="relative py-16 overflow-hidden border-t border-b border-white/[0.04]">
      <div className="absolute inset-y-0 left-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, #0C0C0C 0%, transparent 100%)' }} />
      <div className="absolute inset-y-0 right-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(-90deg, #0C0C0C 0%, transparent 100%)' }} />

      <div className="flex mb-4 overflow-hidden">
        <div className="flex animate-marquee-left will-change-transform">
          {doubled1.map((item, i) => (
            <MarqueeItem key={`r1-${i}`} {...item} />
          ))}
        </div>
      </div>

      <div className="flex overflow-hidden">
        <div className="flex animate-marquee-right will-change-transform">
          {doubled2.map((item, i) => (
            <MarqueeItem key={`r2-${i}`} {...item} />
          ))}
        </div>
      </div>

      <div className="text-center mt-8">
        <span className="text-[15px] tracking-[0.4em] uppercase text-[#646973]/60 font-bold">
          Một số thương hiệu đã từng hợp tác thực hiện
        </span>
      </div>
    </section>
  );
}
