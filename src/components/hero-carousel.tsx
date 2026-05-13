'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    src: '/carousel/slide-1.png',
    title: 'Segar Setiap Hari',
    subtitle: 'Nikmati kesegaran buah asli dalam setiap tegukan',
    gradient: 'from-green-600/80 to-emerald-700/80',
  },
  {
    src: '/carousel/slide-2.png',
    title: 'Bersama Teman Terdekat',
    subtitle: 'FreshUp, pilihan tepat untuk berkumpul bersama sahabat',
    gradient: 'from-orange-600/80 to-amber-700/80',
  },
  {
    src: '/carousel/slide-3.png',
    title: 'Energi untuk Aktif',
    subtitle: 'Dorongan energi alami setelah olahraga dengan FreshUp',
    gradient: 'from-teal-600/80 to-cyan-700/80',
  },
  {
    src: '/carousel/slide-4.png',
    title: 'Sehat Bersama Keluarga',
    subtitle: 'Minuman sehat yang disukai semua anggota keluarga',
    gradient: 'from-pink-600/80 to-rose-700/80',
  },
  {
    src: '/carousel/slide-5.png',
    title: 'Gaya Hidup Modern',
    subtitle: 'Tampil stylish dengan FreshUp di setiap momen',
    gradient: 'from-emerald-600/80 to-green-700/80',
  },
  {
    src: '/carousel/slide-6.png',
    title: 'Kualitas Terjamin',
    subtitle: '100% buah asli, rendah gula, tanpa pengawet',
    gradient: 'from-amber-600/80 to-yellow-700/80',
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Auto-advance like Spotify
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 1.1,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? '-100%' : '100%',
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section
      id="home-carousel"
      className="relative w-full overflow-hidden"
      style={{ perspective: '1200px' }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides container */}
      <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[75vh] lg:h-[85vh]">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 200, damping: 30 },
              opacity: { duration: 0.4 },
              scale: { duration: 0.5 },
            }}
            className="absolute inset-0"
          >
            {/* Image */}
            <div className="absolute inset-0">
              <Image
                src={slides[current].src}
                alt={slides[current].title}
                fill
                className="object-cover"
                priority={current === 0}
                sizes="100vw"
              />
            </div>

            {/* Gradient overlay with 3D depth */}
            <div
              className={`absolute inset-0 bg-gradient-to-t ${slides[current].gradient}`}
              style={{
                background:
                  'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0.3) 100%)',
              }}
            />

            {/* 3D light effect */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)',
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Content overlay */}
        <div className="absolute inset-0 flex items-end z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-4"
                >
                  <span className="text-lg">🍹</span>
                  <span className="text-white/90 text-xs sm:text-sm font-bold tracking-wide">
                    MINUMAN BUAH SEGAR #1
                  </span>
                </motion.div>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mb-3 leading-tight">
                  {slides[current].title}
                </h2>
                <p className="text-base sm:text-lg text-white/75 max-w-lg">
                  {slides[current].subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Nav arrows */}
        <button
          onClick={prev}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 border border-white/10 flex items-center justify-center transition-all duration-300 group"
          aria-label="Slide sebelumnya"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-white/70 group-hover:text-white transition-colors" />
        </button>
        <button
          onClick={next}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 border border-white/10 flex items-center justify-center transition-all duration-300 group"
          aria-label="Slide selanjutnya"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-white/70 group-hover:text-white transition-colors" />
        </button>
      </div>

      {/* Progress bar - Spotify style */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
          <div className="flex items-center gap-2 sm:gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="relative flex-1 h-1.5 rounded-full overflow-hidden group"
              >
                {/* Background track */}
                <div className="absolute inset-0 bg-white/20 rounded-full" />
                {/* Active progress */}
                {i === current ? (
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-white rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: isPaused ? `${0}%` : '100%' }}
                    transition={{
                      duration: 4,
                      ease: 'linear',
                    }}
                    key={`progress-${current}-${isPaused ? 'paused' : 'playing'}`}
                  />
                ) : i < current ? (
                  <div className="absolute inset-0 bg-white/70 rounded-full" />
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
