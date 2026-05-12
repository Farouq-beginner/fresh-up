'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  const scrollToProducts = () => {
    const el = document.getElementById('product-catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-600 via-emerald-500 to-teal-400 min-h-[90vh] flex items-center">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-yellow-300/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-green-300/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-emerald-200/20 rounded-full blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6"
            >
              <Sparkles className="h-4 w-4 text-yellow-300" />
              <span className="text-white/90 text-sm font-medium">Minuman Buah Segar #1</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
              FreshUp!
              <br />
              <span className="text-yellow-300">Segarnya</span> Hidup Sehat
            </h1>

            <p className="text-lg sm:text-xl text-white/85 mb-6 max-w-lg mx-auto lg:mx-0">
              100% Buah Asli, Rendah Gula, Tanpa Pengawet
            </p>

            {/* Promo Banner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full px-6 py-3 mb-8 shadow-lg"
            >
              <span className="text-2xl">🎉</span>
              <span className="text-gray-900 font-bold text-sm sm:text-base">
                Beli 2 Gratis 1 Khusus Minggu Ini!
              </span>
            </motion.div>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={scrollToProducts}
                className="bg-white text-green-700 hover:bg-green-50 font-bold text-lg px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all"
              >
                Belanja Sekarang
                <ArrowDown className="ml-2 h-5 w-5" />
              </Button>
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <div className="flex -space-x-1">
                  <span className="text-lg">🍊</span>
                  <span className="text-lg">🍓</span>
                  <span className="text-lg">🥭</span>
                </div>
                <span>3 Varian Rasa</span>
              </div>
            </div>
          </motion.div>

          {/* Group photo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md lg:max-w-lg">
              <div className="absolute inset-0 bg-white/10 rounded-3xl blur-xl" />
              <Image
                src="/products/group-photo.png"
                alt="FreshUp Beverage Collection"
                width={600}
                height={600}
                className="relative rounded-3xl shadow-2xl object-cover w-full h-auto"
                priority
              />
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="absolute -left-2 sm:left-4 top-8 bg-white rounded-2xl shadow-lg px-3 py-2"
            >
              <span className="text-2xl">🍊</span>
              <p className="text-xs font-bold text-orange-600">Best Seller</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
              className="absolute -right-2 sm:right-4 top-1/3 bg-white rounded-2xl shadow-lg px-3 py-2"
            >
              <span className="text-2xl">🍓</span>
              <p className="text-xs font-bold text-pink-600">Popular</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
              className="absolute left-4 sm:left-12 bottom-12 bg-white rounded-2xl shadow-lg px-3 py-2"
            >
              <span className="text-2xl">🥭</span>
              <p className="text-xs font-bold text-amber-600">New!</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full h-auto fill-white">
          <path d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
