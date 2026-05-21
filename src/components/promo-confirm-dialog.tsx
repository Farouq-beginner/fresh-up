'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Percent, Clock, X, Check, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/lib/store';
import { PRODUCTS } from '@/lib/types';
import { toast } from 'sonner';
import { useState } from 'react';

const PROMO_DETAILS: Record<string, {
  title: string;
  subtitle: string;
  gradient: string;
  icon: typeof Percent;
  emoji: string;
  discountPercent: number;
  minPurchase: number;
  terms: string[];
}> = {
  diskon20: {
    title: 'Diskon 20% Paket Hemat!',
    subtitle: 'Beli paket 6 botol dan hemat 20%',
    gradient: 'from-emerald-500 via-green-500 to-teal-600',
    icon: Percent,
    emoji: '💰',
    discountPercent: 20,
    minPurchase: 6,
    terms: [
      'Minimal pembelian 6 botol',
      'Berlaku untuk semua varian',
      'Tidak dapat digabung dengan promo lain',
    ],
  },
  flash: {
    title: 'Flash Sale 15%!',
    subtitle: 'Harga spesial untuk semua varian',
    gradient: 'from-pink-500 via-rose-500 to-red-500',
    icon: Clock,
    emoji: '⏰',
    discountPercent: 15,
    minPurchase: 0,
    terms: [
      'Berlaku jam 12:00 - 13:00 WIB',
      'Berlaku untuk semua varian',
      'Tidak dapat digabung dengan promo lain',
    ],
  },
};

export default function PromoConfirmDialog() {
  const { activePromoDialog, setActivePromoDialog, setPromoDialogConfirmed, cart, getCartTotal, getCartCount } = useAppStore();
  const [applied, setApplied] = useState(false);

  const isOpen = activePromoDialog === 'diskon20' || activePromoDialog === 'flash';

  if (!activePromoDialog || !PROMO_DETAILS[activePromoDialog]) return null;

  const details = PROMO_DETAILS[activePromoDialog];
  const Icon = details.icon;
  const subtotal = getCartTotal();
  const cartCount = getCartCount();
  const savingsAmount = Math.round(subtotal * details.discountPercent / 100);
  const meetsMinimum = details.minPurchase === 0 || cartCount >= details.minPurchase;

  const handleApply = () => {
    if (!meetsMinimum) {
      toast.error(`Minimal ${details.minPurchase} botol untuk promo ini!`, {
        description: `Tambahkan ${details.minPurchase - cartCount} botol lagi ke keranjang.`,
        duration: 4000,
      });
      return;
    }
    setApplied(true);
    setPromoDialogConfirmed(true);
    toast.success('Promo berhasil diterapkan! 🎉', {
      description: `${details.title} — Hemat Rp ${savingsAmount.toLocaleString('id-ID')}`,
      duration: 3000,
    });
  };

  const handleContinue = () => {
    setApplied(false);
    setActivePromoDialog(null);
  };

  const handleClose = () => {
    if (applied) {
      // If already applied, continuing is the same as close
      setApplied(false);
      setActivePromoDialog(null);
      return;
    }
    setActivePromoDialog(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) handleClose(); }}>
      <DialogContent className="sm:max-w-lg rounded-2xl p-0 overflow-hidden max-h-[90vh] flex flex-col" showCloseButton={false}>
        {/* Header with gradient */}
        <div className={`relative bg-gradient-to-r ${details.gradient} px-5 pt-5 pb-6 shrink-0`}>
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/20"
            />
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.15, 0.05] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/15"
            />
          </div>
          <button
            onClick={handleClose}
            className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <X className="h-4 w-4 text-white" />
          </button>
          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-2 shadow-lg"
            >
              <Icon className="h-6 w-6 text-white" />
            </motion.div>
            <h2 className="text-xl sm:text-2xl font-black text-white mb-0.5">{details.title}</h2>
            <p className="text-white/80 text-xs sm:text-sm">{details.subtitle}</p>
          </div>
        </div>

        <DialogHeader className="sr-only">
          <DialogTitle>{details.title}</DialogTitle>
          <DialogDescription>Konfirmasi penerapan promo diskon {details.discountPercent}%</DialogDescription>
        </DialogHeader>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 min-h-0">
          <AnimatePresence mode="wait">
            {!applied ? (
              <motion.div
                key="apply"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="px-4 py-4 sm:px-6 sm:py-5 space-y-4"
              >
                {/* Discount preview for each product */}
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-gray-700 mb-2">💰 Estimasi Hemat</h3>
                  {PRODUCTS.map((product, i) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-gray-50 border border-gray-100"
                    >
                      <div
                        className="w-10 h-14 rounded-lg overflow-hidden shrink-0 flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${product.colorFrom}30, ${product.colorTo}50)`,
                        }}
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={24}
                          height={40}
                          className="object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-400 line-through">
                            Rp {product.price.toLocaleString('id-ID')}
                          </span>
                          <span className="text-sm font-bold text-green-600">
                            Rp {Math.round(product.price * (1 - details.discountPercent / 100)).toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>
                      <div className="shrink-0 bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-lg">
                        -{details.discountPercent}%
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Your savings */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3 border border-green-200"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-gray-600">Subtotal saat ini</span>
                    <span className="text-xs font-semibold">Rp {subtotal.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-green-600 font-medium">Diskon {details.discountPercent}%</span>
                    <span className="text-xs font-bold text-green-600">-Rp {savingsAmount.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="border-t border-green-200 pt-1.5 flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-700">Total setelah diskon</span>
                    <span className="text-base font-black text-green-700">
                      Rp {(subtotal - savingsAmount).toLocaleString('id-ID')}
                    </span>
                  </div>
                </motion.div>

                {/* Minimum purchase warning */}
                {!meetsMinimum && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-amber-50 rounded-xl p-3 border border-amber-200"
                  >
                    <p className="text-xs text-amber-700 font-medium">
                      ⚠️ Minimal pembelian {details.minPurchase} botol. Anda baru {cartCount} botol.
                    </p>
                  </motion.div>
                )}

                {/* Terms */}
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                  <p className="text-xs font-bold text-gray-600 mb-1.5">Syarat & Ketentuan:</p>
                  <ul className="space-y-1">
                    {details.terms.map((term, i) => (
                      <li key={i} className="text-[11px] text-gray-500 flex items-start gap-1.5">
                        <span className="text-gray-400 mt-0.5">•</span>
                        {term}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 pt-1 pb-2">
                  <Button
                    variant="outline"
                    onClick={handleClose}
                    className="flex-1 rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50 font-semibold h-11"
                  >
                    Batal
                  </Button>
                  <Button
                    onClick={handleApply}
                    className={`flex-1 bg-gradient-to-r ${details.gradient} hover:opacity-90 text-white font-bold rounded-xl shadow-lg h-11`}
                  >
                    <Check className="h-4 w-4 mr-1" />
                    Terapkan Promo
                  </Button>
                </div>
              </motion.div>
            ) : (
              /* Success state with Lanjutkan button */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-4 py-6 sm:px-6 sm:py-8 flex flex-col items-center text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                  className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4"
                >
                  <CheckCircle2 className="h-10 w-10 text-green-600" />
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-xl font-black text-gray-900 mb-1"
                >
                  Promo Berhasil Diterapkan! 🎉
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-sm text-gray-500 mb-4"
                >
                  {details.title}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="w-full bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200 mb-6"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600">Subtotal</span>
                    <span className="text-xs font-semibold">Rp {subtotal.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-green-600 font-medium">Diskon {details.discountPercent}%</span>
                    <span className="text-xs font-bold text-green-600">-Rp {savingsAmount.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="border-t border-green-200 pt-1.5 flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-700">Total</span>
                    <span className="text-lg font-black text-green-700">
                      Rp {(subtotal - savingsAmount).toLocaleString('id-ID')}
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="w-full space-y-3"
                >
                  <Button
                    onClick={handleContinue}
                    className={`w-full bg-gradient-to-r ${details.gradient} hover:opacity-90 text-white font-bold rounded-xl shadow-lg h-12 text-base`}
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Lanjutkan ke Checkout
                  </Button>
                  <p className="text-[11px] text-gray-400">
                    Kembali ke halaman checkout untuk menyelesaikan pesanan
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
