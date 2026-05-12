'use client';

import { motion } from 'framer-motion';

const features = [
  {
    icon: '🍊',
    title: '100% Buah Asli',
    description: 'Dibuat dari sari buah asli pilihan tanpa campuran sintetis',
  },
  {
    icon: '🚫',
    title: 'Tanpa Pengawet',
    description: 'Bebas pengawet buatan dan bahan kimia berbahaya',
  },
  {
    icon: '🍬',
    title: 'Rendah Gula',
    description: 'Kandungan gula rendah, aman untuk diet dan gaya hidup sehat',
  },
  {
    icon: '💪',
    title: 'Kaya Vitamin C',
    description: 'Sumber vitamin C alami untuk daya tahan tubuh optimal',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function FeaturesSection() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
            Kenapa Pilih <span className="text-green-600">FreshUp</span>?
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Kualitas terbaik untuk kesehatan Anda dan keluarga
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow border border-green-100"
            >
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-2xl bg-white shadow-sm group-hover:scale-110 transition-transform">
                <span className="text-3xl">{feature.icon}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
