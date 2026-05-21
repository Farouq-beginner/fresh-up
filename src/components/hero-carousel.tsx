'use client';

import Image from 'next/image';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  { src: '/carousel/slide-1.png', title: 'Segar Setiap Hari', subtitle: 'Nikmati kesegaran buah asli dalam setiap tegukan' },
  { src: '/carousel/slide-2.png', title: 'Bersama Teman Terdekat', subtitle: 'FreshUp, pilihan tepat untuk berkumpul bersama sahabat' },
  { src: '/carousel/slide-3.png', title: 'Energi untuk Aktif', subtitle: 'Dorongan energi alami setelah olahraga dengan FreshUp' },
  { src: '/carousel/slide-4.png', title: 'Sehat Bersama Keluarga', subtitle: 'Minuman sehat yang disukai semua anggota keluarga' },
  { src: '/carousel/slide-5.png', title: 'Gaya Hidup Modern', subtitle: 'Tampil stylish dengan FreshUp di setiap momen' },
  { src: '/carousel/slide-6.png', title: 'Kualitas Terjamin', subtitle: '100% buah asli, rendah gula, tanpa pengawet' },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 1,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 1,
  }),
};

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isDragging = useRef(false);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goTo = useCallback((index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  }, [current]);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 4000);
  }, [next]);

  useEffect(() => {
    resetTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [resetTimer]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    isDragging.current = false;
    if (Math.abs(info.offset.x) > 50 || Math.abs(info.velocity.x) > 300) {
      if (info.offset.x > 0 || info.velocity.x > 300) {
        prev();
      } else {
        next();
      }
    }
    resetTimer();
  };

  return (
    <section
      id="home-carousel"
      className="relative w-full"
      onMouseEnter={() => { setIsPaused(true); if (timerRef.current) clearInterval(timerRef.current); }}
      onMouseLeave={() => { setIsPaused(false); resetTimer(); }}
    >
      {/* Slides Container */}
      <div className="relative w-full h-[40vh] sm:h-[50vh] md:h-[65vh] lg:h-[85vh] overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              type: 'tween',
              duration: 0.5,
              ease: [0.32, 0.72, 0, 1],
            }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragStart={() => { isDragging.current = true; }}
            onDragEnd={handleDragEnd}
          >
            <div className="absolute inset-0">
              <Image src={slides[current].src} alt={slides[current].title} fill className="object-cover" priority={current === 0} sizes="100vw" />
            </div>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0.3) 100%)' }} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)' }} />
          </motion.div>
        </AnimatePresence>

        {/* Content overlay */}
        <div className="absolute inset-0 flex items-end z-10 pointer-events-none">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 md:pb-24 w-full">
            <AnimatePresence mode="wait">
              <motion.div key={current} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
                <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-2.5 sm:px-4 py-1 sm:py-2 mb-2 sm:mb-4">
                  <span className="text-sm sm:text-lg">🍹</span>
                  <span className="text-white/90 text-[10px] sm:text-sm font-bold tracking-wide">MINUMAN BUAH SEGAR #1</span>
                </div>
                <h2 className="text-xl sm:text-3xl md:text-5xl lg:text-6xl font-black text-white mb-1 sm:mb-3 leading-tight">{slides[current].title}</h2>
                <p className="text-xs sm:text-base md:text-lg text-white/75 max-w-lg">{slides[current].subtitle}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Nav arrows */}
        <button onClick={() => { prev(); resetTimer(); }} className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 border border-white/10 flex items-center justify-center transition-all group" aria-label="Previous">
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white/70 group-hover:text-white transition-colors" />
        </button>
        <button onClick={() => { next(); resetTimer(); }} className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 border border-white/10 flex items-center justify-center transition-all group" aria-label="Next">
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white/70 group-hover:text-white transition-colors" />
        </button>

        {/* Progress bar */}
        <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 sm:gap-3">
              {slides.map((_, i) => (
                <button key={i} onClick={() => { goTo(i); resetTimer(); }} className="relative flex-1 h-1.5 rounded-full overflow-hidden">
                  <div className="absolute inset-0 bg-white/20 rounded-full" />
                  {i === current ? (
                    <motion.div className="absolute inset-y-0 left-0 bg-white rounded-full" initial={{ width: '0%' }} animate={{ width: isPaused ? '0%' : '100%' }} transition={{ duration: 4, ease: 'linear' }} key={`p-${current}-${isPaused ? 'p' : 'r'}`} />
                  ) : i < current ? (
                    <div className="absolute inset-0 bg-white/70 rounded-full" />
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Animated Wave Section - positioned below the carousel */}
      <div className="relative w-full bg-white" style={{ marginTop: '-1px' }}>
        <div className="relative w-full overflow-hidden" style={{ height: '100px' }}>
          {/* Wave Layer 1 - back (green tint, slow) */}
          <motion.svg
            className="absolute bottom-0 left-0"
            style={{ width: '200%', height: '100px' }}
            viewBox="0 0 2880 120"
            preserveAspectRatio="none"
            fill="none"
            animate={{ x: ['0%', '-25%'] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          >
            <path
              d="M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 C1680,100 1920,20 2160,60 C2400,100 2640,20 2880,60 L2880,120 L0,120 Z"
              fill="rgba(34,197,94,0.08)"
            />
          </motion.svg>

          {/* Wave Layer 2 - middle (white semi, medium) */}
          <motion.svg
            className="absolute bottom-0 left-0"
            style={{ width: '200%', height: '100px' }}
            viewBox="0 0 2880 120"
            preserveAspectRatio="none"
            fill="none"
            animate={{ x: ['-25%', '0%'] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            <path
              d="M0,75 C200,40 400,100 600,65 C800,30 1000,95 1200,65 C1400,35 1600,100 1800,65 C2000,30 2200,95 2400,65 C2600,35 2800,80 2880,75 L2880,120 L0,120 Z"
              fill="rgba(255,255,255,0.5)"
            />
          </motion.svg>

          {/* Wave Layer 3 - front (solid white, fast) */}
          <motion.svg
            className="absolute bottom-0 left-0"
            style={{ width: '200%', height: '100px' }}
            viewBox="0 0 2880 120"
            preserveAspectRatio="none"
            fill="none"
            animate={{ x: ['0%', '-25%'] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          >
            <path
              d="M0,90 C180,65 360,110 540,85 C720,60 900,105 1080,85 C1260,65 1440,100 1620,85 C1800,70 1980,105 2160,85 C2340,65 2520,100 2700,85 C2820,75 2880,90 2880,90 L2880,120 L0,120 Z"
              fill="white"
            />
          </motion.svg>
        </div>
      </div>
    </section>
  );
}
