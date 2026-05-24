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
      <div className="relative w-full h-[35vh] sm:h-[50vh] md:h-[65vh] lg:h-[80vh] overflow-hidden">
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
              ease: [0.32, 0.72, 0, 1] as [number, number, number, number],
            }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
          >
            <div className="absolute inset-0">
              <Image src={slides[current].src} alt={slides[current].title} fill className="object-cover" priority={current === 0} sizes="100vw" />
            </div>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0.3) 100%)' }} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)' }} />
          </motion.div>
        </AnimatePresence>

        {/* Content overlay - compact for mobile */}
        <div className="absolute inset-0 flex items-end z-10 pointer-events-none">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-8 sm:pb-20 md:pb-24 w-full">
            <AnimatePresence mode="wait">
              <motion.div key={current} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
                <div className="inline-flex items-center gap-1 sm:gap-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-2 sm:px-4 py-0.5 sm:py-2 mb-1 sm:mb-4">
                  <span className="text-[10px] sm:text-lg">🍹</span>
                  <span className="text-white/90 text-[8px] sm:text-sm font-bold tracking-wide">MINUMAN BUAH SEGAR #1</span>
                </div>
                <h2 className="text-sm sm:text-3xl md:text-5xl lg:text-6xl font-black text-white mb-0.5 sm:mb-3 leading-tight">{slides[current].title}</h2>
                <p className="text-[9px] sm:text-base md:text-lg text-white/75 max-w-lg">{slides[current].subtitle}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Nav arrows - smaller on mobile */}
        <button onClick={() => { prev(); resetTimer(); }} className="absolute left-1 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-20 w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 border border-white/10 flex items-center justify-center transition-all group" aria-label="Previous">
          <ChevronLeft className="h-3 w-3 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white/70 group-hover:text-white transition-colors" />
        </button>
        <button onClick={() => { next(); resetTimer(); }} className="absolute right-1 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 border border-white/10 flex items-center justify-center transition-all group" aria-label="Next">
          <ChevronRight className="h-3 w-3 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white/70 group-hover:text-white transition-colors" />
        </button>

        {/* Progress bar */}
        <div className="absolute bottom-2 sm:bottom-4 left-0 right-0 z-20">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1.5 sm:gap-3">
              {slides.map((_, i) => (
                <button key={i} onClick={() => { goTo(i); resetTimer(); }} className="relative flex-1 h-1 sm:h-1.5 rounded-full overflow-hidden">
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

      {/* Animated Wave Divider - overlaps the carousel bottom */}
      <div className="relative w-full -mt-6 sm:-mt-12 md:-mt-16 z-10 pointer-events-none">
        <div className="relative w-full h-[50px] sm:h-[80px] md:h-[120px] overflow-hidden">
          {/* Wave Layer 1 - back (semi-white, slow) */}
          <svg
            className="absolute bottom-0 left-0 w-[200%] h-full"
            viewBox="0 0 2880 120"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ animation: 'waveMove1 12s linear infinite', willChange: 'transform' }}
          >
            <path d="M0,50 C240,85 480,15 720,50 C960,85 1200,15 1440,50 C1680,85 1920,15 2160,50 C2400,85 2640,15 2880,50 L2880,120 L0,120 Z" fill="rgba(255,255,255,0.4)" />
          </svg>

          {/* Wave Layer 2 - middle (white, medium) */}
          <svg
            className="absolute bottom-0 left-0 w-[200%] h-full"
            viewBox="0 0 2880 120"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ animation: 'waveMove2 8s linear infinite', willChange: 'transform' }}
          >
            <path d="M0,65 C200,35 400,90 600,60 C800,30 1000,90 1200,60 C1400,30 1600,90 1800,60 C2000,30 2200,90 2400,60 C2600,30 2800,75 2880,65 L2880,120 L0,120 Z" fill="rgba(255,255,255,0.6)" />
          </svg>

          {/* Wave Layer 3 - front (solid white, fast) */}
          <svg
            className="absolute bottom-0 left-0 w-[200%] h-full"
            viewBox="0 0 2880 120"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ animation: 'waveMove3 6s linear infinite', willChange: 'transform' }}
          >
            <path d="M0,80 C180,55 360,100 540,75 C720,50 900,95 1080,75 C1260,55 1440,90 1620,75 C1800,60 1980,95 2160,75 C2340,55 2520,90 2700,75 C2820,65 2880,80 2880,80 L2880,120 L0,120 Z" fill="white" />
          </svg>
        </div>
      </div>
    </section>
  );
}
