'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Users, Heart, Sparkles, Target, MessageCircle } from 'lucide-react';
import { useAppStore } from '@/lib/store';

const teamMembers = [
  {
    name: 'Farouq Gusmo Abdilah 25051204337',
    role: 'Founder & CEO',
    emoji: '👨‍💼',
    color: 'from-green-400 to-emerald-500',
    bgGradient: 'from-green-50 to-emerald-50',
    borderColor: 'border-green-200',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    description: 'Visioner di balik FreshUp yang berkomitmen menghadirkan minuman sehat untuk semua.',
  },
  {
    name: 'Bagas',
    role: 'Head of Product',
    emoji: '👩‍🔬',
    color: 'from-orange-400 to-amber-500',
    bgGradient: 'from-orange-50 to-amber-50',
    borderColor: 'border-orange-200',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    description: 'Ahli formulasi yang memastikan setiap botol FreshUp memiliki kualitas terbaik.',
  },
  {
    name: 'Budi Santoso',
    role: 'Marketing Lead',
    emoji: '📊',
    color: 'from-pink-400 to-rose-500',
    bgGradient: 'from-pink-50 to-rose-50',
    borderColor: 'border-pink-200',
    iconBg: 'bg-pink-100',
    iconColor: 'text-pink-600',
    description: 'Strategis kreatif yang membawa FreshUp ke hati masyarakat Indonesia.',
  },
  {
    name: 'Dewi Lestari',
    role: 'Head of Operations',
    emoji: '⚙️',
    color: 'from-teal-400 to-cyan-500',
    bgGradient: 'from-teal-50 to-cyan-50',
    borderColor: 'border-teal-200',
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-600',
    description: 'Memastikan setiap proses produksi FreshUp berjalan lancar dan efisien.',
  },
  {
    name: 'Fajar Nugroho',
    role: 'R&D Specialist',
    emoji: '🔬',
    color: 'from-violet-400 to-purple-500',
    bgGradient: 'from-violet-50 to-purple-50',
    borderColor: 'border-violet-200',
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
    description: 'Peneliti inovatif yang terus mengembangkan varian rasa baru FreshUp.',
  },
];

const values = [
  {
    icon: Heart,
    title: 'Kesehatan Utama',
    description: 'Kami percaya bahwa minuman sehat harusnya mudah diakses dan nikmat.',
    gradient: 'from-green-50 to-emerald-50',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    border: 'border-green-100',
  },
  {
    icon: Sparkles,
    title: 'Inovasi Tanpa Henti',
    description: 'Selalu berinovasi untuk menghadirkan produk terbaik bagi pelanggan.',
    gradient: 'from-orange-50 to-amber-50',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    border: 'border-orange-100',
  },
  {
    icon: Target,
    title: 'Kualitas Terjamin',
    description: 'Setiap botol FreshUp melewati standar kualitas yang ketat.',
    gradient: 'from-pink-50 to-rose-50',
    iconBg: 'bg-pink-100',
    iconColor: 'text-pink-600',
    border: 'border-pink-100',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function AboutUs() {
  const setView = useAppStore((s) => s.setView);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-28 bg-gradient-to-br from-green-50 via-white to-orange-50 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-100/40 rounded-full blur-[120px] -translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-100/40 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block bg-green-50 text-green-700 text-sm font-bold px-5 py-2 rounded-full mb-6 border border-green-200"
            >
              🌿 Tentang Kami
            </motion.span>
            <h1 className="text-4xl sm:text-6xl font-black text-gray-900 mb-6 leading-tight">
              Kenali Lebih Dekat{' '}
              <span>
                <span className="text-green-600">Fresh</span>
                <span className="text-orange-500">Up</span>
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
              Kami adalah tim muda bersemangat dari <span className="font-bold text-green-600">Universitas Negeri Surabaya</span> yang berkomitmen menghadirkan minuman buah segar, sehat, dan berkualitas untuk masyarakat Indonesia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 sm:py-24 bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-50/50 rounded-full blur-[150px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden bg-gradient-to-br from-green-100 to-emerald-100 shadow-xl">
                <Image
                  src="/products/logo-no-bg.png"
                  alt="FreshUp Story"
                  fill
                  className="object-contain p-16"
                />
                {/* Decorative overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-green-600/10 to-transparent" />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl px-5 py-3 border border-green-100"
              >
                <p className="text-2xl font-black text-green-600">2024</p>
                <p className="text-xs text-gray-500 font-semibold">Didirikan</p>
              </motion.div>
            </motion.div>

            {/* Right - Text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-6">
                Cerita{' '}
                <span>
                  <span className="text-green-600">Fresh</span>
                  <span className="text-orange-500">Up</span>
                </span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  FreshUp lahir dari kecemasan melihat banyaknya minuman kemasan yang mengandung
                  gula berlebih dan pengawet berbahaya. Kami percaya bahwa masyarakat Indonesia
                  berhak mendapatkan minuman yang tidak hanya segar dan nikmat, tetapi juga sehat.
                </p>
                <p>
                  Bermula dari proyek kampus di <span className="font-bold text-gray-800">Universitas Negeri Surabaya, Kampus Ketintang</span>,
                  lima mahasiswa dengan visi yang sama bergabung untuk mewujudkan impian ini.
                  Dengan semangat muda dan pengetahuan yang kami miliki, kami merancang FreshUp
                  sebagai minuman buah 100% asli, rendah gula, dan tanpa pengawet.
                </p>
                <p>
                  Setiap botol FreshUp adalah bukti komitmen kami terhadap kesehatan dan kualitas.
                  Dari pemilihan buah terbaik hingga proses produksi yang higienis, kami memastikan
                  setiap tegukan membawa kesegaran dan manfaat nyata bagi tubuh Anda.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  { num: '3', label: 'Varian Rasa' },
                  { num: '5', label: 'Anggota Tim' },
                  { num: '100%', label: 'Buah Asli' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="text-center p-4 rounded-2xl bg-gray-50 border border-gray-100"
                  >
                    <p className="text-2xl sm:text-3xl font-black text-green-600">{stat.num}</p>
                    <p className="text-xs text-gray-500 font-semibold mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block bg-orange-50 text-orange-700 text-sm font-bold px-5 py-2 rounded-full mb-4 border border-orange-200">
              💡 Nilai Kami
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-gray-900 mb-4">
              Prinsip yang Kami Pegang
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Tiga pilar yang menjadi fondasi setiap keputusan kami
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          >
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  variants={cardVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`group relative bg-gradient-to-br ${value.gradient} rounded-3xl p-8 text-center border ${value.border} cursor-pointer transition-shadow duration-300 hover:shadow-lg`}
                >
                  <div className={`w-14 h-14 mx-auto mb-5 flex items-center justify-center rounded-2xl ${value.iconBg} shadow-sm`}>
                    <Icon className={`h-7 w-7 ${value.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-green-100/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-100/30 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block bg-green-50 text-green-700 text-sm font-bold px-5 py-2 rounded-full mb-4 border border-green-200">
              👥 Tim Kami
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-gray-900 mb-4">
              Wajah di Balik{' '}
              <span>
                <span className="text-green-600">Fresh</span>
                <span className="text-orange-500">Up</span>
              </span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Lima individu berbakat yang berkomitmen menghadirkan yang terbaik
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {teamMembers.map((member) => (
              <motion.div
                key={member.name}
                variants={cardVariants}
                whileHover={{ y: -10, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className={`group relative bg-gradient-to-br ${member.bgGradient} rounded-3xl border ${member.borderColor} cursor-pointer overflow-hidden transition-shadow duration-500 hover:shadow-xl`}
              >
                {/* Top emoji area with glass effect on hover */}
                <div className="relative h-40 flex items-center justify-center overflow-hidden">
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${member.color} opacity-15`} />
                  {/* Decorative circle */}
                  <div
                    className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full opacity-15 group-hover:opacity-25 transition-opacity duration-500"
                    style={{ backgroundColor: member.iconColor === 'text-green-600' ? '#22C55E' : member.iconColor === 'text-orange-600' ? '#F97316' : member.iconColor === 'text-pink-600' ? '#EC4899' : member.iconColor === 'text-teal-600' ? '#14B8A6' : '#8B5CF6' }}
                  />
                  {/* Glass effect on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"
                    style={{
                      background: 'rgba(255, 255, 255, 0.12)',
                      backdropFilter: 'blur(4px)',
                      WebkitBackdropFilter: 'blur(4px)',
                      boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.5)',
                    }}
                  />
                  <div
                    className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none"
                    style={{
                      background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.3) 44%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.3) 56%, transparent 65%)',
                    }}
                  />
                  {/* Emoji avatar */}
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-10 text-6xl sm:text-7xl"
                  >
                    {member.emoji}
                  </motion.div>
                </div>

                {/* Info - clean, no glass */}
                <div className="relative p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className={`text-sm font-semibold ${member.iconColor} mb-3`}>{member.role}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{member.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-50/60 rounded-full blur-[150px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block bg-emerald-50 text-emerald-700 text-sm font-bold px-5 py-2 rounded-full mb-4 border border-emerald-200">
              📍 Lokasi Kami
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-gray-900 mb-4">
              Berasal dari{' '}
              <span className="text-green-600">UNESA</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              {/* Map placeholder */}
              <div className="relative h-64 sm:h-80 bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute top-8 left-8 w-20 h-20 rounded-full bg-green-200/50 blur-xl" />
                  <div className="absolute bottom-12 right-12 w-32 h-32 rounded-full bg-emerald-200/50 blur-xl" />
                </div>
                <div className="relative z-10 text-center">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <MapPin className="h-12 w-12 text-green-600 mx-auto mb-3" />
                  </motion.div>
                  <p className="text-green-800 font-bold text-lg">Universitas Negeri Surabaya</p>
                  <p className="text-green-600 text-sm">Kampus Ketintang</p>
                </div>
              </div>

              {/* Info */}
              <div className="p-6 sm:p-8">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Alamat</p>
                      <p className="text-sm text-gray-600">Universitas Negeri Surabaya, Kampus Ketintang<br />Jl. Ketintang, Gayungan, Surabaya, Jawa Timur 60231</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                      <Users className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Tim Kami</p>
                      <p className="text-sm text-gray-600">5 mahasiswa UNESA yang berdedikasi menghadirkan minuman sehat berkualitas</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-gradient-to-r from-green-600 to-emerald-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-5xl font-black text-white mb-6">
              Tertarik dengan FreshUp?
            </h2>
            <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
              Coba sekarang dan rasakan kesegaran buah asli dalam setiap tegukan!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setView('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setTimeout(() => {
                    const el = document.getElementById('product-catalog');
                    if (el) {
                      const offset = el.getBoundingClientRect().top + window.pageYOffset - 80;
                      window.scrollTo({ top: offset, behavior: 'smooth' });
                    }
                  }, 400);
                }}
                className="bg-white text-green-700 font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all"
              >
                Lihat Produk Kami
              </motion.button>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/6281234567890?text=Halo%20FreshUp!%20Saya%20ingin%20bertanya%20tentang%20produk."
                target="_blank"
                className="bg-white/15 backdrop-blur-sm border border-white/25 text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/25 transition-all inline-flex items-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                Hubungi Kami
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
