'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Clock, Gift, Percent, Check, Copy, Sparkles, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useAppStore } from '@/lib/store';

const promos = [
  {
    id: 'b2g1',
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
    code: 'FRESHUP-B2G1',
    discount: 'Beli 2 Gratis 1',
  },
  {
    id: 'diskon20',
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
    code: 'FRESHUP-HEMAT20',
    discount: 'Diskon 20%',
  },
  {
    id: 'flash',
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
    code: 'FRESHUP-FLASH',
    discount: 'Harga Spesial',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function PromoSection() {
  const [claimedPromos, setClaimedPromos] = useState<Set<string>>(new Set());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { setFreeProductPickerOpen, cart, getCartCount } = useAppStore();

  const handleClaim = (promoId: string, code: string) => {
    if (promoId === 'b2g1') {
      // Special handling for B2G1 - open free product picker
      const cartCount = getCartCount();
      if (cartCount < 2) {
        toast.error('Minimal 2 produk di keranjang!', {
          description: 'Tambahkan minimal 2 produk ke keranjang untuk menggunakan promo Beli 2 Gratis 1.',
          duration: 4000,
        });
        return;
      }
      setClaimedPromos(prev => new Set(prev).add(promoId));
      navigator.clipboard.writeText(code).catch(() => {});
      setFreeProductPickerOpen(true);
      toast.success('Promo Beli 2 Gratis 1 aktif! 🎉', {
        description: 'Pilih 1 produk yang ingin Anda dapatkan gratis!',
        duration: 4000,
      });
      return;
    }

    navigator.clipboard.writeText(code).then(() => {
      setClaimedPromos(prev => new Set(prev).add(promoId));
      setCopiedId(promoId);
      toast.success('Kode promo berhasil diklaim! 🎉', {
        description: `Kode "${code}" disalin ke clipboard. Gunakan saat checkout!`,
        duration: 4000,
      });
      setTimeout(() => setCopiedId(null), 2000);
    }).catch(() => {
      setClaimedPromos(prev => new Set(prev).add(promoId));
      toast.success('Kode promo berhasil diklaim! 🎉', {
        description: `Gunakan kode "${code}" saat checkout untuk mendapatkan diskon!`,
        duration: 5000,
      });
    });
  };

  const handleCopyCode = (code: string, promoId: string) => {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedId(promoId);
      toast.success('Kode disalin!', { description: code });
      setTimeout(() => setCopiedId(null), 2000);
    }).catch(() => {
      toast.info(`Kode promo: ${code}`);
    });
  };

  return (
    <section
      id="promo-section"
      className="py-4 sm:py-20 md:py-28 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden"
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
          className="text-center mb-3 sm:mb-16"
        >
          <span className="inline-block bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 text-[9px] sm:text-sm font-bold px-3 sm:px-5 py-1 sm:py-2 rounded-full mb-1.5 sm:mb-4 border border-orange-200">
            🔥 Promo Spesial
          </span>
          <h2 className="text-base sm:text-3xl md:text-5xl font-black text-gray-900 mb-0.5 sm:mb-4">
            Promo <span><span className="text-green-600">Fresh</span><span className="text-orange-500">Up!</span></span>
          </h2>
          <p className="text-gray-500 text-[9px] sm:text-lg max-w-2xl mx-auto">
            Jangan lewatkan penawaran terbatas untuk Anda
          </p>
        </motion.div>

        {/* Promo cards - vertical stack on mobile, grid on desktop */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="flex flex-col sm:grid sm:grid-cols-3 gap-2 sm:gap-6 lg:gap-8"
        >
          {promos.map((promo, i) => {
            const Icon = promo.icon;
            const isClaimed = claimedPromos.has(promo.id);
            return (
              <motion.div
                key={promo.id}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                className={`group relative bg-gradient-to-br ${promo.bgGradient} rounded-2xl sm:rounded-3xl border ${promo.borderColor} overflow-hidden hover:shadow-xl transition-shadow duration-500`}
              >
                {/* Mobile: horizontal compact layout */}
                <div className="flex sm:hidden items-center gap-2 p-2.5">
                  {/* Emoji circle */}
                  <div className={`relative shrink-0 w-10 h-10 flex items-center justify-center rounded-xl ${promo.iconBg} shadow-sm`}>
                    <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${promo.gradient} opacity-20`} />
                    <span className="relative text-base">{promo.emoji}</span>
                  </div>

                  {/* Text content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[11px] font-black text-gray-900 leading-tight mb-0.5">{promo.title}</h3>
                    <p className="text-[8px] text-gray-500 leading-tight">{promo.description}</p>
                  </div>

                  {/* Claim button or Code reveal */}
                  <div className="shrink-0">
                    {!isClaimed ? (
                      <button
                        onClick={() => handleClaim(promo.id, promo.code)}
                        className={`flex items-center gap-1 bg-gradient-to-r ${promo.gradient} text-white font-bold text-[9px] px-3 py-1.5 rounded-lg shadow-md`}
                      >
                        <Zap className="h-2.5 w-2.5" />
                        Klaim
                      </button>
                    ) : (
                      <div className="flex items-center gap-1">
                        <div className={`flex items-center gap-1 bg-white/80 backdrop-blur-sm rounded-lg px-2 py-1 border ${promo.borderColor}`}>
                          <Sparkles className={`h-2.5 w-2.5 ${promo.iconColor}`} />
                          <span className="text-[8px] font-mono font-bold text-gray-700">{promo.code}</span>
                        </div>
                        <button
                          onClick={() => handleCopyCode(promo.code, promo.id)}
                          className="p-1 rounded-lg bg-white/80 hover:bg-white border border-gray-200 transition-colors"
                        >
                          {copiedId === promo.id ? <Check className="h-2.5 w-2.5 text-green-600" /> : <Copy className="h-2.5 w-2.5 text-gray-400" />}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Mobile: Claimed status badge */}
                {isClaimed && (
                  <div className="flex sm:hidden items-center gap-1 px-2.5 pb-2">
                    <div className="flex items-center gap-1 bg-green-50 text-green-600 rounded-full px-2 py-0.5">
                      <Check className="h-2 w-2" />
                      <span className="text-[7px] font-bold">Sudah Diklaim</span>
                    </div>
                    <span className="text-[7px] text-gray-400">
                      {promo.id === 'b2g1' ? 'Pilih produk gratis!' : 'Gunakan kode saat checkout'}
                    </span>
                  </div>
                )}

                {/* Desktop: full card layout */}
                {/* Top visual area */}
                <div className="relative hidden sm:flex h-36 items-center justify-center overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${promo.gradient} opacity-20`} />
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500" style={{ backgroundColor: i === 0 ? '#FF9A3C' : i === 1 ? '#22C55E' : '#FF4D6D' }} />
                  <div className="absolute -top-3 -left-3 w-20 h-20 rounded-full opacity-15 group-hover:opacity-25 transition-opacity duration-500" style={{ backgroundColor: i === 0 ? '#FFD93D' : i === 1 ? '#34D399' : '#FF8FA3' }} />
                  {/* Glass on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(4px)' }} />
                  <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none" style={{ background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.3) 44%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.3) 56%, transparent 65%)' }} />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 25%, transparent 50%)' }} />
                  <motion.div animate={{ y: [0, -4, 0], rotate: [0, 3, -3, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }} className="relative z-10 text-5xl md:text-6xl">
                    {promo.emoji}
                  </motion.div>
                </div>

                {/* Desktop: Content */}
                <div className="relative hidden sm:block p-6 md:p-8">
                  <div className={`flex w-14 h-14 rounded-2xl ${promo.iconBg} items-center justify-center mb-5 shadow-lg ${promo.shadowColor} group-hover:shadow-xl transition-shadow duration-300`}>
                    <Icon className={`h-7 w-7 ${promo.iconColor}`} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-3">
                    {promo.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-5">
                    {promo.description}
                  </p>

                  {/* Code - HIDDEN until claimed */}
                  <AnimatePresence mode="wait">
                    {isClaimed ? (
                      <motion.div
                        key="code"
                        initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginBottom: 16 }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`flex-1 flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-xl px-4 py-2.5 border ${promo.borderColor}`}>
                            <Sparkles className={`h-4 w-4 ${promo.iconColor} shrink-0`} />
                            <span className="text-sm font-mono font-bold text-gray-700 truncate">{promo.code}</span>
                          </div>
                          <button
                            onClick={() => handleCopyCode(promo.code, promo.id)}
                            className="shrink-0 p-2 rounded-xl bg-white/70 hover:bg-white border border-gray-200 transition-colors"
                            title="Salin kode"
                          >
                            {copiedId === promo.id ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4 text-gray-500" />}
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="hidden"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="mb-4"
                      >
                        <div className="flex items-center gap-2 bg-gray-100/60 backdrop-blur-sm rounded-xl px-4 py-2.5 border border-gray-200/60">
                          <EyeOff className="h-4 w-4 text-gray-400 shrink-0" />
                          <span className="text-sm text-gray-400 font-medium">Klaim untuk melihat kode</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Claim button */}
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleClaim(promo.id, promo.code)}
                    disabled={isClaimed}
                    className={`inline-flex items-center gap-2 font-bold text-sm px-6 py-3 rounded-2xl shadow-lg transition-all duration-300 ${
                      isClaimed
                        ? 'bg-green-100 text-green-700 shadow-none cursor-default border border-green-200'
                        : `bg-gradient-to-r ${promo.gradient} text-white ${promo.shadowColor} hover:shadow-xl`
                    }`}
                  >
                    {isClaimed ? (
                      <><Check className="h-4 w-4" /> Sudah Diklaim</>
                    ) : (
                      <><Zap className="h-4 w-4" /> Klaim Sekarang</>
                    )}
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-3 sm:mt-12 text-center">
          <div className="inline-flex items-center gap-1 sm:gap-3 bg-white rounded-lg sm:rounded-2xl px-3 sm:px-6 py-1 sm:py-3 shadow-lg shadow-gray-100/50 border border-gray-100">
            <Zap className="h-3 w-3 sm:h-5 sm:w-5 text-orange-500" />
            <span className="text-[8px] sm:text-sm font-bold text-gray-600">Promo terbatas! Berlaku sementara</span>
            <Zap className="h-3 w-3 sm:h-5 sm:w-5 text-orange-500" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
