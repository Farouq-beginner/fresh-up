'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, ArrowDown, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRef } from 'react';

const floatingFruits = [
  { emoji: '🍊', x: '10%', y: '15%', delay: 0, duration: 4 },
  { emoji: '🍓', x: '85%', y: '20%', delay: 1, duration: 3.5 },
  { emoji: '🥭', x: '75%', y: '70%', delay: 0.5, duration: 4.5 },
  { emoji: '🍋', x: '15%', y: '75%', delay: 1.5, duration: 3.8 },
  { emoji: '🫐', x: '50%', y: '10%', delay: 2, duration: 4.2 },
  { emoji: '✨', x: '30%', y: '40%', delay: 0.8, duration: 5 },
  { emoji: '🍃', x: '65%', y: '50%', delay: 1.2, duration: 4.8 },
];

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.05]);

  const scrollToProducts = () => {
    const el = document.getElementById('product-catalog');
    if (el) {
      const headerOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section ref={ref} id="promo-section" className="relative overflow-hidden min-h-screen flex items-center">
      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-green-700 via-emerald-600 to-teal-500" />
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(255,200,0,0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(255,100,50,0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 80%, rgba(0,200,100,0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(255,200,0,0.15) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0"
        />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Floating fruits */}
      {floatingFruits.map((fruit, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl sm:text-5xl pointer-events-none select-none"
          style={{ left: fruit.x, top: fruit.y }}
          animate={{
            y: [0, -25, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: fruit.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: fruit.delay,
          }}
        >
          {fruit.emoji}
        </motion.div>
      ))}

      {/* Glowing orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/4 right-1/4 w-72 h-72 bg-yellow-300/15 rounded-full blur-[100px]"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-green-300/20 rounded-full blur-[120px]"
      />

      <motion.div style={{ y, opacity }} className="relative w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Text content */}
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, type: 'spring' }}
                className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-5 py-2.5 mb-8"
              >
                <Sparkles className="h-4 w-4 text-yellow-300" />
                <span className="text-white/90 text-sm font-semibold tracking-wide">MINUMAN BUAH SEGAR #1</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-6"
              >
                <span className="block">Fresh</span>
                <span className="block">
                  Up!{' '}
                  <span className="bg-gradient-to-r from-yellow-300 via-amber-300 to-orange-300 bg-clip-text text-transparent">
                    Segarnya
                  </span>
                </span>
                <span className="block text-3xl sm:text-4xl lg:text-5xl font-bold text-white/80 mt-2">
                  Hidup Sehat
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg sm:text-xl text-white/75 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed"
              >
                100% Buah Asli · Rendah Gula · Tanpa Pengawet · Kaya Vitamin C
              </motion.p>

              {/* Promo Banner */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
                className="mb-10"
              >
                <div className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 rounded-2xl px-7 py-4 shadow-2xl shadow-orange-500/30 animate-glow-pulse">
                  <motion.span
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-3xl"
                  >
                    🎉
                  </motion.span>
                  <div className="text-left">
                    <p className="text-gray-900 font-extrabold text-base sm:text-lg leading-tight">
                      Beli 2 Gratis 1
                    </p>
                    <p className="text-gray-700/80 text-xs font-medium">Khusus Minggu Ini!</p>
                  </div>
                  <Zap className="h-5 w-5 text-yellow-700" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    onClick={scrollToProducts}
                    className="bg-white text-green-700 hover:bg-green-50 font-bold text-lg px-10 py-7 rounded-2xl shadow-2xl shadow-black/20 hover:shadow-green-900/30 transition-all duration-300 group"
                  >
                    Belanja Sekarang
                    <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
                  </Button>
                </motion.div>
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {['🍊', '🍓', '🥭'].map((e, i) => (
                      <motion.span
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                        className="text-2xl bg-white/20 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center border border-white/30"
                      >
                        {e}
                      </motion.span>
                    ))}
                  </div>
                  <div className="text-left">
                    <p className="text-white font-bold text-sm">3 Varian</p>
                    <p className="text-white/60 text-xs">Rasa Segar</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Group photo */}
            <motion.div
              initial={{ opacity: 0, x: 60, rotateY: -15 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
              className="relative flex justify-center lg:justify-end"
            >
              <motion.div style={{ scale }} className="relative w-full max-w-md lg:max-w-xl">
                {/* Glow behind image */}
                <div className="absolute inset-4 bg-gradient-to-br from-yellow-300/30 via-green-300/20 to-orange-300/30 rounded-[2rem] blur-2xl" />
                <div className="absolute inset-0 bg-white/10 rounded-[2rem] blur-xl" />

                <motion.div
                  whileHover={{ scale: 1.03, rotate: 0.5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="relative"
                >
                  <Image
                    src="/products/group-photo.png"
                    alt="FreshUp Beverage Collection"
                    width={600}
                    height={600}
                    className="relative rounded-[2rem] shadow-2xl shadow-black/30 object-cover w-full h-auto border border-white/20"
                    priority
                  />
                </motion.div>

                {/* Floating cards */}
                <motion.div
                  animate={{ y: [0, -10, 0], rotate: [0, -2, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  className="absolute -left-4 sm:left-0 top-6 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl px-4 py-3 border border-white/50"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🍊</span>
                    <div>
                      <p className="text-xs font-extrabold text-orange-600">Best Seller</p>
                      <p className="text-[10px] text-gray-500">Orange Fresh</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 10, 0], rotate: [0, 2, 0] }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                  className="absolute -right-4 sm:right-0 top-1/3 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl px-4 py-3 border border-white/50"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🍓</span>
                    <div>
                      <p className="text-xs font-extrabold text-pink-600">Popular</p>
                      <p className="text-[10px] text-gray-500">Strawberry Blast</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  animate={{ y: [0, -8, 0], rotate: [0, -1, 0] }}
                  transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                  className="absolute left-4 sm:left-10 bottom-10 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl px-4 py-3 border border-white/50"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🥭</span>
                    <div>
                      <p className="text-xs font-extrabold text-amber-600">New!</p>
                      <p className="text-[10px] text-gray-500">Mango Boost</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto fill-white" preserveAspectRatio="none">
          <path d="M0,60 C240,120 480,0 720,60 C960,120 1200,20 1440,60 L1440,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  );
}
