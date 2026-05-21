'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, X, Sparkles, CheckCircle2, ShoppingBag } from 'lucide-react';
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

export default function FreeProductPicker() {
  const { activePromoDialog, setActivePromoDialog, addFreeItem, setPromoDialogConfirmed, cart, getCartTotal } = useAppStore();
  const [selectedFreeProduct, setSelectedFreeProduct] = useState<string | null>(null);

  const isOpen = activePromoDialog === 'b2g1';

  // Get product IDs already in cart (non-free) so we can highlight them
  const cartProductIds = cart.filter(i => !i.isFreeItem).map(i => i.productId);
  const subtotal = getCartTotal();

  const handleSelectFree = (productId: string) => {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    setSelectedFreeProduct(productId);
    setPromoDialogConfirmed(true);
    addFreeItem(product);
    toast.success('Produk gratis dipilih! 🎉', {
      description: `${product.name} ditambahkan GRATIS ke keranjang Anda!`,
      duration: 3000,
    });
  };

  const handleContinue = () => {
    setSelectedFreeProduct(null);
    setActivePromoDialog(null);
  };

  const handleClose = () => {
    setSelectedFreeProduct(null);
    setActivePromoDialog(null);
  };

  const selectedProduct = selectedFreeProduct ? PRODUCTS.find(p => p.id === selectedFreeProduct) : null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) handleClose(); }}>
      <DialogContent className="sm:max-w-lg rounded-2xl p-0 overflow-hidden max-h-[90vh] flex flex-col" showCloseButton={false}>
        {/* Header with gradient */}
        <div className="relative bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 px-5 pt-5 pb-6 shrink-0">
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
              <Gift className="h-6 w-6 text-white" />
            </motion.div>
            <h2 className="text-xl sm:text-2xl font-black text-white mb-0.5">Pilih Produk Gratis!</h2>
            <p className="text-white/80 text-xs sm:text-sm">Beli 2 Gratis 1 — Pilih 1 produk gratis untuk Anda</p>
          </div>
        </div>

        <DialogHeader className="sr-only">
          <DialogTitle>Pilih Produk Gratis</DialogTitle>
          <DialogDescription>Pilih 1 produk yang ingin Anda dapatkan secara gratis</DialogDescription>
        </DialogHeader>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 min-h-0">
          <AnimatePresence mode="wait">
            {!selectedFreeProduct ? (
              /* Product selection state */
              <motion.div
                key="select"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="px-4 py-4 sm:px-6 sm:py-5 space-y-3"
              >
                <AnimatePresence>
                  {PRODUCTS.map((product, i) => {
                    const isInCart = cartProductIds.includes(product.id);
                    return (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="relative group"
                      >
                        <button
                          onClick={() => handleSelectFree(product.id)}
                          className="w-full flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl border-2 border-gray-100 hover:border-orange-300 bg-white hover:bg-orange-50/50 transition-all duration-300 shadow-sm hover:shadow-md"
                        >
                          {/* Product image */}
                          <div
                            className="w-14 h-20 sm:w-16 sm:h-22 rounded-xl overflow-hidden shrink-0 flex items-center justify-center relative"
                            style={{
                              background: `linear-gradient(135deg, ${product.colorFrom}30, ${product.colorTo}50)`,
                            }}
                          >
                            <Image
                              src={product.image}
                              alt={product.name}
                              width={40}
                              height={60}
                              className="object-contain"
                            />
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0 text-left">
                            <div className="flex items-center gap-2 mb-0.5">
                              <h3 className="font-bold text-gray-900 text-sm sm:text-base truncate">
                                {product.name}
                              </h3>
                              {isInCart && (
                                <span className="text-[9px] sm:text-[10px] bg-green-100 text-green-700 font-bold px-1.5 py-0.5 rounded-full shrink-0">
                                  Di keranjang
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 mb-1">Rasa {product.flavor}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-xs sm:text-sm line-through text-gray-400">
                                Rp {product.price.toLocaleString('id-ID')}
                              </span>
                              <span className="text-sm sm:text-base font-black text-green-600">GRATIS</span>
                            </div>
                          </div>

                          {/* Select indicator */}
                          <div className="shrink-0 w-10 h-10 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-200/50 group-hover:scale-110 transition-transform">
                            <Sparkles className="h-5 w-5 text-white" />
                          </div>
                        </button>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                <p className="text-center text-xs text-gray-400 pt-1">
                  Pilih 1 produk yang ingin Anda dapatkan gratis
                </p>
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
                  Produk Gratis Dipilih! 🎉
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-sm text-gray-500 mb-4"
                >
                  {selectedProduct?.name} ditambahkan GRATIS
                </motion.p>

                {/* Selected product preview */}
                {selectedProduct && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="w-full bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200 mb-6"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-16 rounded-lg overflow-hidden shrink-0 flex items-center justify-center relative"
                        style={{
                          background: `linear-gradient(135deg, ${selectedProduct.colorFrom}30, ${selectedProduct.colorTo}50)`,
                        }}
                      >
                        <Image
                          src={selectedProduct.image}
                          alt={selectedProduct.name}
                          width={30}
                          height={48}
                          className="object-contain"
                        />
                        <div className="absolute -top-1 -right-1 bg-green-500 text-white text-[7px] font-black px-1 py-0.5 rounded shadow">GRATIS</div>
                      </div>
                      <div className="flex-1 min-w-0 text-left">
                        <p className="text-sm font-bold text-gray-900">{selectedProduct.name}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs line-through text-gray-400">Rp {selectedProduct.price.toLocaleString('id-ID')}</span>
                          <span className="text-sm font-black text-green-600">Rp 0</span>
                        </div>
                      </div>
                    </div>
                    <div className="border-t border-green-200 mt-3 pt-2 flex items-center justify-between">
                      <span className="text-sm font-bold text-gray-700">Anda hemat</span>
                      <span className="text-base font-black text-green-700">
                        Rp {selectedProduct.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </motion.div>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="w-full space-y-3"
                >
                  <Button
                    onClick={handleContinue}
                    className="w-full bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 hover:opacity-90 text-white font-bold rounded-xl shadow-lg h-12 text-base"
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
