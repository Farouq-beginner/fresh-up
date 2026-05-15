'use client';

import { motion } from 'framer-motion';
import { Droplets, ShieldCheck, Candy, HeartPulse } from 'lucide-react';

const features = [
  {
    icon: Droplets,
    emoji: '🍊',
    title: '100% Buah Asli',
    description: 'Dibuat dari sari buah asli pilihan tanpa campuran sintetis',
    gradient: 'from-orange-50 to-amber-50',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    border: 'border-orange-100',
    hoverShadow: 'hover:shadow-orange-100/60',
    glowColor: 'rgba(249,115,22,0.15)',
  },
  {
    icon: ShieldCheck,
    emoji: '🛡️',
    title: 'Tanpa Pengawet',
    description: 'Bebas pengawet buatan dan bahan kimia berbahaya',
    gradient: 'from-emerald-50 to-green-50',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    border: 'border-emerald-100',
    hoverShadow: 'hover:shadow-emerald-100/60',
    glowColor: 'rgba(16,185,129,0.15)',
  },
  {
    icon: Candy,
    emoji: '🍬',
    title: 'Rendah Gula',
    description: 'Kandungan gula rendah, aman untuk diet dan gaya hidup sehat',
    gradient: 'from-pink-50 to-rose-50',
    iconBg: 'bg-pink-100',
    iconColor: 'text-pink-600',
    border: 'border-pink-100',
    hoverShadow: 'hover:shadow-pink-100/60',
    glowColor: 'rgba(236,72,153,0.15)',
  },
  {
    icon: HeartPulse,
    emoji: '💪',
    title: 'Kaya Vitamin C',
    description: 'Sumber vitamin C alami untuk daya tahan tubuh optimal',
    gradient: 'from-yellow-50 to-lime-50',
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    border: 'border-yellow-100',
    hoverShadow: 'hover:shadow-yellow-100/60',
    glowColor: 'rgba(234,179,8,0.15)',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.9, rotateX: 15 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function FeaturesSection() {
  return (
    <section
      id="features-section"
      className="py-20 sm:py-28 bg-white relative overflow-hidden"
      style={{ perspective: '1000px' }}
    >
      {/* Decorative bg with 3D depth */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-green-100/40 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-100/30 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            className="inline-block bg-green-50 text-green-700 text-sm font-bold px-4 py-1.5 rounded-full mb-4"
          >
            ✨ Keunggulan Kami
          </motion.span>
          <h2 className="text-3xl sm:text-5xl font-black text-gray-900 mb-4">
            Kenapa Pilih{' '}
            <span>
              <span className="text-green-600">Fresh</span>
              <span className="text-orange-500">Up</span>
            </span>
            ?
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Kualitas terbaik untuk kesehatan Anda dan keluarga
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{
                  y: -10,
                  rotateY: 5,
                  rotateX: 3,
                  scale: 1.04,
                  transition: { type: 'spring', stiffness: 300, damping: 20 },
                }}
                style={{ transformStyle: 'preserve-3d' }}
                className={`group relative bg-gradient-to-br ${feature.gradient} rounded-3xl p-7 text-center hover:shadow-xl ${feature.hoverShadow} transition-all duration-500 border ${feature.border} cursor-pointer overflow-hidden`}
              >
                {/* Glass overlay on hover */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none z-10"
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(3px)',
                    WebkitBackdropFilter: 'blur(3px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 -1px 0 rgba(0, 0, 0, 0.03)',
                  }}
                />
                {/* Glass shine streak on hover */}
                <div
                  className="absolute inset-0 rounded-3xl overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none z-10"
                  style={{
                    background: 'linear-gradient(105deg, transparent 38%, rgba(255,255,255,0.22) 44%, rgba(255,255,255,0.38) 50%, rgba(255,255,255,0.22) 56%, transparent 62%)',
                  }}
                />
                {/* 3D glow effect on hover */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    boxShadow: `inset 0 0 60px ${feature.glowColor}, 0 0 40px ${feature.glowColor}`,
                  }}
                />

                {/* Glass top reflection */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.1) 25%, transparent 50%)',
                  }}
                />

                <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                    transition={{ duration: 0.5 }}
                    className={`w-16 h-16 mx-auto mb-5 flex items-center justify-center rounded-2xl ${feature.iconBg} shadow-sm group-hover:shadow-lg transition-shadow duration-300`}
                    style={{ transform: 'translateZ(30px)' }}
                  >
                    <Icon className={`h-7 w-7 ${feature.iconColor}`} />
                  </motion.div>
                  <h3
                    className="text-lg font-bold text-gray-900 mb-2"
                    style={{ transform: 'translateZ(20px)' }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-sm text-gray-600 leading-relaxed"
                    style={{ transform: 'translateZ(10px)' }}
                  >
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
