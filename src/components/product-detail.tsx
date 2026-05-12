'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Minus, ShoppingCart, Star, Check, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/lib/store';
import { useState } from 'react';
import { toast } from 'sonner';

const badgeColors: Record<string, string> = {
  'Best Seller': 'bg-orange-500 text-white border-orange-600',
  Popular: 'bg-pink-500 text-white border-pink-600',
  New: 'bg-amber-500 text-white border-amber-600',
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

  const features = [
    '100% Sari Buah Asli',
    'Tanpa Pengawet Buatan',
    'Rendah Gula',
    'Kaya Vitamin C',
    '250ml per botol',
  ];

  return (
    <section className="py-20 sm:py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={handleBack}
            className="text-gray-600 hover:text-green-600 hover:bg-green-50 -ml-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali ke Katalog
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative flex items-center justify-center"
          >
            <div
              className="relative w-full aspect-square max-w-md mx-auto rounded-3xl overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${product.colorFrom}40, ${product.colorTo}60)`,
              }}
            >
              {/* Decorative circles */}
              <div
                className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full opacity-20"
                style={{ backgroundColor: product.colorFrom }}
              />
              <div
                className="absolute -top-8 -left-8 w-32 h-32 rounded-full opacity-15"
                style={{ backgroundColor: product.colorTo }}
              />

              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-8 drop-shadow-2xl"
                priority
              />

              {/* Badge */}
              {product.badge && (
                <div className="absolute top-6 left-6">
                  <Badge className={`${badgeColors[product.badge] || ''} text-sm font-bold px-4 py-1.5`}>
                    {product.badge}
                  </Badge>
                </div>
              )}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
                Rasa {product.flavor}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-500 text-sm">({product.rating}/5)</span>
            </div>

            <p className="text-gray-600 text-base leading-relaxed mb-6">
              {product.description}
            </p>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-extrabold text-green-700">
                Rp {product.price.toLocaleString('id-ID')}
              </span>
              <span className="text-sm text-gray-400">/ {product.volume}</span>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600 shrink-0" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* Free shipping notice */}
            <div className="flex items-center gap-2 bg-green-50 rounded-xl px-4 py-3 mb-8">
              <Truck className="h-5 w-5 text-green-600" />
              <span className="text-sm text-green-700 font-medium">
                Gratis Ongkir untuk pesanan di atas Rp 50.000
              </span>
            </div>

            {/* Quantity + Add to cart */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-none h-12 w-12"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-none h-12 w-12"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <Button
                size="lg"
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl h-12"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Tambah ke Keranjang — Rp {(product.price * quantity).toLocaleString('id-ID')}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
