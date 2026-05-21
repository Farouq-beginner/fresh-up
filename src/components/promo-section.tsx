'use client';

import { motion } from 'framer-motion';
import { Zap, Clock, Gift, Percent } from 'lucide-react';

const promos = [
  {
    icon: Gift,
    emoji: '🎉',
    title: 'Beli 2 Gratis 1',
    description: 'Khusus minggu ini! Beli 2 botol FreshUp gratis 1 botol pilihan Anda.',
    gradient: 'from-amber-400 via-orange-500 to-red-500',
    shadowColor: 'shadow-orange-500/30',
    bgGradient: 'from-orange-50 to-amber-50',
    borderColor: 'border-orange-200',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
  },
  {
    icon: Percent,
    emoji: '💰',
    title: 'Diskon 20% Paket Hemat',
    description: 'Beli paket 6 botol dan dapatkan diskon 20%. Semakin banyak semakin hemat!',
    gradient: 'from-emerald-400 via-green-500 to-teal-600',
    shadowColor: 'shadow-green-500/30',
    bgGradient: 'from-green-50 to-emerald-50',
    borderColor: 'border-green-200',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    icon: Clock,
    emoji: '⏰',
    title: 'Flash Sale Jam 12',
    description: 'Setiap hari jam 12:00-13:00, dapatkan harga spesial untuk semua varian!',
    gradient: 'from-pink-400 via-rose-500 to-red-500',
    shadowColor: 'shadow-pink-500/30',
    bgGradient: 'from-pink-50 to-rose-50',
    borderColor: 'border-pink-200',
    iconBg: 'bg-pink-100',
    iconColor: 'text-pink-600',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function PromoSection() {
  return (
    <section
      id="promo-section"
      className="py-6 sm:py-20 md:py-28 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden"
    >
      <div className="absolute top-10 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-orange-100/40 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-56 sm:w-80 h-56 sm:h-80 bg-green-100/40 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4 sm:mb-16"
        >
          <span className="inline-block bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 text-[10px] sm:text-sm font-bold px-3 sm:px-5 py-1 sm:py-2 rounded-full mb-2 sm:mb-4 border border-orange-200">
            🔥 Promo Spesial
          </span>
          <h2 className="text-lg sm:text-3xl md:text-5xl font-black text-gray-900 mb-1 sm:mb-4">
            Promo <span><span className="text-green-600">Fresh</span><span className="text-orange-500">Up!</span></span>
          </h2>
          <p className="text-gray-500 text-xs sm:text-lg max-w-2xl mx-auto">
            Jangan lewatkan penawaran terbatas untuk Anda
          </p>
        </motion.div>

        {/* Promo cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6 lg:gap-8"
        >
          {promos.map((promo, i) => {
            const Icon = promo.icon;
            return (
              <motion.div
                key={promo.title}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                className={`group relative bg-gradient-to-br ${promo.bgGradient} rounded-2xl sm:rounded-3xl border ${promo.borderColor} cursor-pointer overflow-hidden hover:shadow-xl transition-shadow duration-500`}
              >
                {/* Top visual area */}
                <div className="relative h-12 sm:h-36 flex items-center justify-center overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${promo.gradient} opacity-20`} />
                  <div className="absolute -bottom-6 -right-6 w-20 h-20 sm:w-32 sm:h-32 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500" style={{ backgroundColor: i === 0 ? '#FF9A3C' : i === 1 ? '#22C55E' : '#FF4D6D' }} />
                  <div className="absolute -top-3 -left-3 w-14 h-14 sm:w-20 sm:h-20 rounded-full opacity-15 group-hover:opacity-25 transition-opacity duration-500" style={{ backgroundColor: i === 0 ? '#FFD93D' : i === 1 ? '#34D399' : '#FF8FA3' }} />
                  {/* Glass on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(4px)' }} />
                  <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none" style={{ background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.3) 44%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.3) 56%, transparent 65%)' }} />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 25%, transparent 50%)' }} />
                  <motion.div animate={{ y: [0, -4, 0], rotate: [0, 3, -3, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }} className="relative z-10 text-xl sm:text-5xl md:text-6xl">
                    {promo.emoji}
                  </motion.div>
                </div>

                {/* Content */}
                <div className="relative p-3 sm:p-6 md:p-8">
                  <div className={`hidden sm:flex w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl ${promo.iconBg} items-center justify-center mb-3 sm:mb-5 shadow-lg ${promo.shadowColor} group-hover:shadow-xl transition-shadow duration-300`}>
                    <Icon className={`h-6 w-6 sm:h-7 sm:w-7 ${promo.iconColor}`} />
                  </div>
                  <h3 className="text-xs sm:text-xl md:text-2xl font-black text-gray-900 mb-0.5 sm:mb-3">
                    {promo.title}
                  </h3>
                  <p className="text-[9px] sm:text-sm text-gray-600 leading-relaxed mb-2 sm:mb-5">
                    {promo.description}
                  </p>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className={`inline-flex items-center gap-1 sm:gap-2 bg-gradient-to-r ${promo.gradient} text-white font-bold text-[10px] sm:text-sm px-3 sm:px-6 py-1.5 sm:py-3 rounded-lg sm:rounded-2xl shadow-lg ${promo.shadowColor} hover:shadow-xl transition-shadow duration-300`}
                  >
                    <Zap className="h-3 w-3 sm:h-4 sm:w-4" />
                    Klaim Sekarang
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-4 sm:mt-12 text-center">
          <div className="inline-flex items-center gap-1.5 sm:gap-3 bg-white rounded-lg sm:rounded-2xl px-3 sm:px-6 py-1.5 sm:py-3 shadow-lg shadow-gray-100/50 border border-gray-100">
            <Zap className="h-3 w-3 sm:h-5 sm:w-5 text-orange-500" />
            <span className="text-[10px] sm:text-sm font-bold text-gray-600">Promo terbatas! Berlaku sementara</span>
            <Zap className="h-3 w-3 sm:h-5 sm:w-5 text-orange-500" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
