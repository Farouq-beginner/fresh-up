'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Minus, ShoppingCart, Star, Truck, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useAppStore } from '@/lib/store';
import { PRODUCTS } from '@/lib/types';
import { useState } from 'react';
import { toast } from 'sonner';

const badgeColors: Record<string, { bg: string; text: string }> = {
  'Best Seller': { bg: 'bg-gradient-to-r from-orange-500 to-amber-500', text: 'text-white' },
  Popular: { bg: 'bg-gradient-to-r from-pink-500 to-rose-500', text: 'text-white' },
  New: { bg: 'bg-gradient-to-r from-amber-500 to-yellow-500', text: 'text-white' },
};

export default function ProductDetail() {
  const { selectedProduct, selectProduct, setView, addToCart } = useAppStore();
  const [quantity, setQuantity] = useState(1);

  if (!selectedProduct) return null;

  const product = selectedProduct;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${quantity}x ${product.name} ditambahkan ke keranjang!`);
    setQuantity(1);
  };

  const handleBack = () => {
    selectProduct(null);
    setView('home');
  };

  const handleWhatsApp = () => {
    const msg = `Halo FreshUp! Saya tertarik dengan produk ${product.name} (${product.flavor}). Apakah masih tersedia?`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const features = [
    { icon: '🍊', text: '100% Sari Buah Asli' },
    { icon: '🚫', text: 'Tanpa Pengawet Buatan' },
    { icon: '🍬', text: 'Rendah Gula' },
    { icon: '💪', text: 'Kaya Vitamin C' },
    { icon: '🧪', text: '250ml per botol' },
  ];

  const otherProducts = PRODUCTS.filter((p) => p.id !== product.id);

  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-white to-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-10"
        >
          <motion.div whileHover={{ x: -4 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="ghost"
              onClick={handleBack}
              className="text-gray-600 hover:text-green-600 hover:bg-green-50 -ml-2 text-base font-semibold"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Kembali ke Katalog
            </Button>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="relative flex items-center justify-center"
          >
            <div
              className="relative w-full aspect-square max-w-lg mx-auto rounded-[2rem] overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${product.colorFrom}30, ${product.colorTo}50)`,
              }}
            >
              {/* Animated decorative circles */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full"
                style={{ backgroundColor: product.colorFrom }}
              />
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 6, repeat: Infinity, delay: 1 }}
                className="absolute -top-12 -left-12 w-48 h-48 rounded-full"
                style={{ backgroundColor: product.colorTo }}
              />

              <motion.div
                whileHover={{ scale: 1.05, rotate: -1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="w-full h-full"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-12 drop-shadow-2xl"
                  priority
                />
              </motion.div>

              {/* Badge */}
              {product.badge && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', delay: 0.3 }}
                  className="absolute top-8 left-8"
                >
                  <Badge className={`${badgeColors[product.badge]?.bg || ''} ${badgeColors[product.badge]?.text || ''} text-sm font-bold px-5 py-2 shadow-lg rounded-full`}>
                    {product.badge}
                  </Badge>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="flex flex-col justify-center"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex self-start items-center gap-1.5 text-sm font-bold text-green-600 bg-green-50 px-4 py-1.5 rounded-full mb-4"
            >
              Rasa {product.flavor}
            </motion.span>

            <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-5">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-500 text-sm font-medium">({product.rating}/5)</span>
            </div>

            <p className="text-gray-600 text-base leading-relaxed mb-7">
              {product.description}
            </p>

            <div className="flex items-baseline gap-3 mb-7">
              <span className="text-4xl font-black text-green-700">
                Rp {product.price.toLocaleString('id-ID')}
              </span>
              <span className="text-sm text-gray-400 font-medium">/ {product.volume}</span>
            </div>

            {/* Features */}
            <div className="space-y-3 mb-8">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2.5"
                >
                  <span className="text-lg">{feature.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Free shipping notice */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl px-5 py-4 mb-8 border border-green-100"
            >
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                <Truck className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-green-700">Gratis Ongkir</p>
                <p className="text-xs text-green-600">Pesanan di atas Rp 50.000</p>
              </div>
            </motion.div>

            {/* Quantity + Add to cart */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="flex items-center bg-white border-2 border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                <motion.div whileTap={{ scale: 0.8 }}>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-none h-12 w-12 hover:bg-green-50"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                </motion.div>
                <span className="w-14 text-center font-bold text-lg">{quantity}</span>
                <motion.div whileTap={{ scale: 0.8 }}>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-none h-12 w-12 hover:bg-green-50"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </motion.div>
              </div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold rounded-2xl h-14 shadow-lg shadow-green-200/50 text-base"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Tambah ke Keranjang — Rp {(product.price * quantity).toLocaleString('id-ID')}
                </Button>
              </motion.div>
            </div>

            {/* WhatsApp button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-4"
            >
              <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-2 border-green-600 text-green-700 hover:bg-green-50 font-bold rounded-2xl h-12 text-base"
                  onClick={handleWhatsApp}
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Tanya via WhatsApp
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Other Variants */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-8">
            Varian Lainnya
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherProducts.map((p) => (
              <motion.div
                key={p.id}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Card
                  className="cursor-pointer overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl bg-white"
                  onClick={() => {
                    selectProduct(p);
                    setQuantity(1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <CardContent className="p-0">
                    <div className="flex items-center">
                      <div
                        className="w-28 h-28 flex items-center justify-center shrink-0"
                        style={{
                          background: `linear-gradient(135deg, ${p.colorFrom}25, ${p.colorTo}40)`,
                        }}
                      >
                        <div className="relative w-16 h-24">
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            className="object-contain"
                          />
                        </div>
                      </div>
                      <div className="p-4">
                        <p className="font-bold text-gray-900">{p.name}</p>
                        <p className="text-sm text-gray-500">Rasa {p.flavor}</p>
                        <p className="text-lg font-black text-green-700 mt-1">
                          Rp {p.price.toLocaleString('id-ID')}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
