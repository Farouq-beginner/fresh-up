'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/lib/store';
import {
  ShoppingBag,
  ArrowRight,
  Star,
  Heart,
  Droplets,
  ShieldCheck,
  Candy,
  HeartPulse,
  Users,
  Award,
  Sparkles,
} from 'lucide-react';

const products = [
  {
    name: 'Orange Fresh',
    flavor: 'Jeruk',
    price: 'Rp 15.000',
    color: 'from-orange-400 to-amber-400',
    emoji: '🍊',
    rating: 4.8,
    badge: 'Best Seller',
  },
  {
    name: 'Strawberry Blast',
    flavor: 'Stroberi',
    price: 'Rp 15.000',
    color: 'from-pink-400 to-rose-400',
    emoji: '🍓',
    rating: 4.6,
    badge: 'Popular',
  },
  {
    name: 'Mango Boost',
    flavor: 'Mangga',
    price: 'Rp 15.000',
    color: 'from-yellow-400 to-orange-400',
    emoji: '🥭',
    rating: 4.7,
    badge: 'New',
  },
];

const features = [
  {
    icon: Droplets,
    title: '100% Buah Asli',
    desc: 'Dibuat dari sari buah pilihan tanpa campuran air',
    color: 'text-green-500',
    bg: 'bg-green-50',
  },
  {
    icon: ShieldCheck,
    title: 'Tanpa Pengawet',
    desc: 'Bebas bahan pengawet dan pewarna buatan',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
  {
    icon: Candy,
    title: 'Rendah Gula',
    desc: 'Hanya menggunakan kemanisan alami dari buah',
    color: 'text-pink-500',
    bg: 'bg-pink-50',
  },
  {
    icon: HeartPulse,
    title: 'Kaya Vitamin C',
    desc: 'Membantu menjaga daya tahan tubuh setiap hari',
    color: 'text-yellow-500',
    bg: 'bg-yellow-50',
  },
];

const stats = [
  { value: '10K+', label: 'Pelanggan', icon: Users },
  { value: '3', label: 'Varian', icon: Sparkles },
  { value: '100%', label: 'Alami', icon: Award },
  { value: '4.8', label: 'Rating', icon: Star },
];

const testimonials = [
  {
    name: 'Rina Susanti',
    location: 'Jakarta',
    text: 'FreshUp benar-benar mengubah cara saya minum jus! Rasanya segar dan alami, tidak seperti jus kemasan lainnya. Anak-anak saya juga suka!',
    avatar: '👩',
    rating: 5,
    product: 'Orange Fresh',
  },
  {
    name: 'Budi Pratama',
    location: 'Bandung',
    text: 'Saya sudah coba banyak merek, tapi FreshUp yang paling enak. Rendah gula dan tanpa pengawet, cocok buat yang lagi diet sehat.',
    avatar: '👨',
    rating: 5,
    product: 'Mango Boost',
  },
  {
    name: 'Sari Dewi',
    location: 'Surabaya',
    text: 'Strawberry Blast-nya juara! Rasa stroberinya natural, nggak terlalu manis. Sekarang jadi langganan setiap minggu. Recommended banget!',
    avatar: '👩‍🦱',
    rating: 5,
    product: 'Strawberry Blast',
  },
];

const floatingEmojis = ['🍊', '🍓', '🥭', '🍋', '🥝', '🍇'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function LandingPage() {
  const setView = useAppStore((s) => s.setView);

  return (
    <div className="min-h-screen overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-orange-50" />
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(ellipse at 20% 50%, rgba(34,197,94,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, rgba(249,115,22,0.15) 0%, transparent 50%)',
              'radial-gradient(ellipse at 80% 50%, rgba(34,197,94,0.15) 0%, transparent 50%), radial-gradient(ellipse at 20% 50%, rgba(249,115,22,0.15) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />

        {/* Floating fruit emojis */}
        {floatingEmojis.map((emoji, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl sm:text-4xl md:text-5xl select-none pointer-events-none"
            style={{
              left: `${10 + i * 15}%`,
              top: `${15 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
          >
            {emoji}
          </motion.div>
        ))}

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100/80 backdrop-blur-sm text-green-700 text-sm font-semibold mb-6 border border-green-200/50">
              <Sparkles className="w-4 h-4" />
              Minuman Sehat #1 di Indonesia
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-green-500">Fresh</span>
            <span className="text-orange-500">Up</span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-gray-600 font-medium mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            Segarnya Hidup Sehat
          </motion.p>

          <motion.p
            className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            Nikmati kesegaran 100% buah asli tanpa pengawet. Rendah gula, kaya vitamin,
            dan menyegarkan setiap hari.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Button
              size="lg"
              className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-6 text-base rounded-xl shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300 group"
              onClick={() => setView('home')}
            >
              <ShoppingBag className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Mulai Belanja
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-orange-300 text-orange-600 hover:bg-orange-50 hover:border-orange-400 font-bold px-8 py-6 text-base rounded-xl transition-all duration-300"
              onClick={() => setView('login')}
            >
              Masuk Akun
            </Button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="w-6 h-10 rounded-full border-2 border-gray-300 flex items-start justify-center p-1.5">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-gray-400"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== PRODUCTS SECTION ===== */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-700 text-sm font-semibold mb-4">
              Produk Kami
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Pilihan <span className="text-green-500">Segar</span> Untuk Kamu
            </h2>
            <p className="text-gray-500 text-base sm:text-lg max-w-lg mx-auto">
              Tiga varian rasa buah asli yang menyegarkan dan menyehatkan
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {products.map((product) => (
              <motion.div
                key={product.name}
                variants={itemVariants}
                className="group relative"
              >
                <div className="relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden">
                  {/* Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${
                      product.badge === 'Best Seller'
                        ? 'bg-orange-500'
                        : product.badge === 'Popular'
                          ? 'bg-pink-500'
                          : 'bg-yellow-500'
                    }`}>
                      {product.badge}
                    </span>
                  </div>

                  {/* Product Image Placeholder */}
                  <div className={`relative h-48 sm:h-56 bg-gradient-to-br ${product.color} flex items-center justify-center overflow-hidden`}>
                    <motion.div
                      className="text-7xl sm:text-8xl"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      {product.emoji}
                    </motion.div>
                    {/* Decorative circles */}
                    <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-white/20" />
                    <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-white/15" />
                  </div>

                  {/* Product Info */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mb-3">Rasa {product.flavor}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-extrabold text-green-600">{product.price}</span>
                      <Button
                        size="sm"
                        className="bg-green-500 hover:bg-green-600 text-white rounded-lg shadow-sm shadow-green-500/20 group-hover:shadow-green-500/40 transition-all"
                        onClick={() => setView('home')}
                      >
                        <ShoppingBag className="w-4 h-4 mr-1" />
                        Beli
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-white to-green-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 text-sm font-semibold mb-4">
              Kenapa FreshUp?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Kualitas <span className="text-orange-500">Terbaik</span> di Kelasnya
            </h2>
            <p className="text-gray-500 text-base sm:text-lg max-w-lg mx-auto">
              Komitmen kami untuk menghadirkan minuman yang benar-benar sehat dan alami
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="group"
              >
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6 text-center hover:shadow-lg hover:border-green-200 transition-all duration-300 h-full">
                  <div className={`w-14 h-14 ${feature.bg} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`w-7 h-7 ${feature.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-green-500 to-green-600 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-6xl">🍊</div>
          <div className="absolute bottom-10 right-10 text-6xl">🍓</div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl">🥭</div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
              Dipercaya Ribuan Pelanggan
            </h2>
            <p className="text-green-100 text-base sm:text-lg max-w-md mx-auto">
              Angka-angka yang membuktikan komitmen kami
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 text-center border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <stat.icon className="w-8 h-8 text-white/80 mx-auto mb-3" />
                <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-green-100 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 text-sm font-semibold mb-4">
              Testimoni
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Kata <span className="text-pink-500">Mereka</span>
            </h2>
            <p className="text-gray-500 text-base sm:text-lg max-w-lg mx-auto">
              Apa kata pelanggan setia FreshUp tentang produk kami
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={itemVariants}
                className="group"
              >
                <div className="bg-gray-50/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-100 hover:shadow-lg hover:border-green-200 transition-all duration-300 h-full flex flex-col">
                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6 flex-1">
                    &ldquo;{t.text}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-200/50">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-100 to-orange-100 flex items-center justify-center text-lg">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                      <div className="text-xs text-gray-400">
                        {t.location} · {t.product}
                      </div>
                    </div>
                    <Heart className="w-4 h-4 text-pink-400 ml-auto fill-pink-400" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== FINAL CTA SECTION ===== */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-orange-50 via-white to-green-50 relative overflow-hidden">
        {/* Decorative floating elements */}
        <motion.div
          className="absolute top-10 right-[10%] text-5xl opacity-30 select-none"
          animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          🍊
        </motion.div>
        <motion.div
          className="absolute bottom-10 left-[10%] text-5xl opacity-30 select-none"
          animate={{ y: [0, -15, 0], rotate: [0, -5, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          🍓
        </motion.div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100/80 text-green-700 text-sm font-semibold mb-6"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Heart className="w-4 h-4 fill-green-500 text-green-500" />
              Mulai Gaya Hidup Sehatmu
            </motion.div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
              Siap Merasakan <br className="hidden sm:block" />
              <span className="text-green-500">Segarnya</span>{' '}
              <span className="text-orange-500">FreshUp</span>?
            </h2>

            <p className="text-gray-500 text-base sm:text-lg max-w-md mx-auto mb-10">
              Bergabung dengan 10.000+ pelanggan yang sudah merasakan kesegaran
              buah asli setiap hari.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold px-10 py-6 text-base rounded-xl shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300 group"
                onClick={() => setView('home')}
              >
                <ShoppingBag className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Mulai Belanja Sekarang
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <p className="text-xs text-gray-400 mt-6">
              Gratis ongkir untuk pesanan pertama 🎉
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-1">
              <span className="text-2xl font-extrabold text-green-400">Fresh</span>
              <span className="text-2xl font-extrabold text-orange-400">Up</span>
            </div>
            <p className="text-sm text-center sm:text-right">
              © 2024 FreshUp. Segarnya Hidup Sehat. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
