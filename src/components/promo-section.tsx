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
  hidden: { opacity: 0, y: 40, rotateX: 15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function PromoSection() {
  return (
    <section
      id="promo-section"
      className="py-20 sm:py-28 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden"
      style={{ perspective: '1000px' }}
    >
      {/* Decorative 3D background elements */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-orange-100/40 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-100/40 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-100/20 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 text-sm font-bold px-5 py-2 rounded-full mb-4 border border-orange-200"
          >
            🔥 Promo Spesial
          </motion.span>
          <h2 className="text-3xl sm:text-5xl font-black text-gray-900 mb-4">
            Promo{' '}
            <span>
              <span className="text-green-600">Fresh</span>
              <span className="text-orange-500">Up!</span>
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Jangan lewatkan penawaran terbatas untuk Anda
          </p>
        </motion.div>

        {/* Promo cards with 3D effect */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {promos.map((promo, i) => {
            const Icon = promo.icon;
            return (
              <motion.div
                key={promo.title}
                variants={itemVariants}
                whileHover={{
                  y: -12,
                  rotateY: 5,
                  rotateX: 5,
                  scale: 1.03,
                  transition: { type: 'spring', stiffness: 300, damping: 20 },
                }}
                style={{ transformStyle: 'preserve-3d' }}
                className={`group relative bg-gradient-to-br ${promo.bgGradient} rounded-3xl p-8 border ${promo.borderColor} cursor-pointer overflow-hidden`}
              >
                {/* Glass overlay on hover */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none z-10"
                  style={{
                    background: 'rgba(255, 255, 255, 0.12)',
                    backdropFilter: 'blur(4px)',
                    WebkitBackdropFilter: 'blur(4px)',
                    border: '1px solid rgba(255, 255, 255, 0.35)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.5), inset 0 -1px 0 rgba(0, 0, 0, 0.03)',
                  }}
                />
                {/* Glass shine streak on hover */}
                <div
                  className="absolute inset-0 rounded-3xl overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none z-10"
                  style={{
                    background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.25) 42%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0.25) 58%, transparent 65%)',
                  }}
                />
                {/* Glass top reflection effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.1) 25%, transparent 50%)',
                  }}
                />

                {/* 3D shadow on hover */}
                <div
                  className={`absolute -inset-1 rounded-3xl bg-gradient-to-br ${promo.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}
                />

                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -6, 0], rotate: [0, 3, -3, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                  className="absolute -top-3 -right-3 text-4xl sm:text-5xl pointer-events-none select-none"
                  style={{ transform: 'translateZ(30px)' }}
                >
                  {promo.emoji}
                </motion.div>

                {/* Content */}
                <div className="relative" style={{ transform: 'translateZ(20px)' }}>
                  <div
                    className={`w-14 h-14 rounded-2xl ${promo.iconBg} flex items-center justify-center mb-5 shadow-lg ${promo.shadowColor} group-hover:shadow-xl transition-shadow duration-300`}
                    style={{ transform: 'translateZ(40px)' }}
                  >
                    <Icon className={`h-7 w-7 ${promo.iconColor}`} />
                  </div>

                  <h3
                    className="text-xl sm:text-2xl font-black text-gray-900 mb-3"
                    style={{ transform: 'translateZ(25px)' }}
                  >
                    {promo.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-5">{promo.description}</p>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`inline-flex items-center gap-2 bg-gradient-to-r ${promo.gradient} text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-lg ${promo.shadowColor} hover:shadow-xl transition-shadow duration-300`}
                    style={{ transform: 'translateZ(35px)' }}
                  >
                    <Zap className="h-4 w-4" />
                    Klaim Sekarang
                  </motion.button>
                </div>

                {/* Decorative 3D shapes */}
                <div
                  className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${i === 0 ? '#FF9A3C' : i === 1 ? '#22C55E' : '#FF4D6D'}, transparent)`,
                    transform: 'translateZ(10px)',
                  }}
                />
                <div
                  className="absolute -top-4 -left-4 w-16 h-16 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(315deg, ${i === 0 ? '#FFD93D' : i === 1 ? '#34D399' : '#FF8FA3'}, transparent)`,
                    transform: 'translateZ(10px)',
                  }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom decorative 3D divider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-6 py-3 shadow-lg shadow-gray-100/50 border border-gray-100">
            <Zap className="h-5 w-5 text-orange-500" />
            <span className="text-sm font-bold text-gray-600">
              Promo terbatas! Berlaku sementara
            </span>
            <Zap className="h-5 w-5 text-orange-500" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
