'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Plus, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useAppStore } from '@/lib/store';
import { PRODUCTS, Product } from '@/lib/types';
import { toast } from 'sonner';

const badgeColors: Record<string, { bg: string; text: string; glow: string }> = {
  'Best Seller': { bg: 'bg-gradient-to-r from-orange-500 to-amber-500', text: 'text-white', glow: 'shadow-orange-200' },
  Popular: { bg: 'bg-gradient-to-r from-pink-500 to-rose-500', text: 'text-white', glow: 'shadow-pink-200' },
  New: { bg: 'bg-gradient-to-r from-amber-500 to-yellow-500', text: 'text-white', glow: 'shadow-amber-200' },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9, rotateX: 10 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ProductCatalog() {
  const { selectProduct, addToCart } = useAppStore();

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} ditambahkan!`, {
      description: `${product.flavor} — Rp ${product.price.toLocaleString('id-ID')}`,
    });
  };

  return (
    <section
      id="product-catalog"
      className="py-20 sm:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 w-80 h-80 bg-orange-100/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-green-100/30 rounded-full blur-[120px]" />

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
            🍹 Pilihan Rasa
          </motion.span>
          <h2 className="text-3xl sm:text-5xl font-black text-gray-900 mb-4">
            Pilihan Rasa{' '}
            <span>
              <span className="text-green-600">Fresh</span>
              <span className="text-orange-500">Up!</span>
            </span>
          </h2>
          <p className="text-gray-500 text-lg">Temukan varian favorit Anda</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {PRODUCTS.map((product) => {
            const badge = badgeColors[product.badge || ''] || badgeColors['New'];
            return (
              <motion.div key={product.id} variants={cardVariants}>
                <motion.div
                  whileHover={{
                    y: -16,
                    rotateY: 3,
                    rotateX: 2,
                    transition: { type: 'spring', stiffness: 300, damping: 20 },
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <Card
                    className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 rounded-3xl bg-white relative"
                    onClick={() => selectProduct(product)}
                  >
                    {/* Glass overlay on hover */}
                    <div className="absolute inset-0 z-20 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"
                      style={{
                        background: 'rgba(255, 255, 255, 0.08)',
                        backdropFilter: 'blur(2px)',
                        WebkitBackdropFilter: 'blur(2px)',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.4), inset 0 -1px 0 rgba(0, 0, 0, 0.05)',
                      }}
                    />
                    {/* Glass shine streak */}
                    <div className="absolute inset-0 z-20 rounded-3xl overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none"
                      style={{
                        background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.2) 45%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0.2) 55%, transparent 60%)',
                        transform: 'translateX(-100%)',
                      }}
                    />
                    <CardContent className="p-0 relative z-10">
                      {/* Product Image Area */}
                      <div
                        className="relative h-72 sm:h-80 flex items-center justify-center overflow-hidden"
                        style={{
                          background: `linear-gradient(135deg, ${product.colorFrom}25, ${product.colorTo}45)`,
                          transformStyle: 'preserve-3d',
                        }}
                      >
                        {/* Animated background circles with 3D depth */}
                        <motion.div
                          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                          className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full"
                          style={{ backgroundColor: product.colorFrom, transform: 'translateZ(-10px)' }}
                        />
                        <motion.div
                          animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.15, 0.05] }}
                          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                          className="absolute -top-8 -left-8 w-36 h-36 rounded-full"
                          style={{ backgroundColor: product.colorTo, transform: 'translateZ(-5px)' }}
                        />

                        {/* Glass top reflection on hover */}
                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          style={{
                            background:
                              'linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.08) 30%, transparent 60%)',
                            transform: 'translateZ(5px)',
                            backdropFilter: 'blur(1px)',
                          }}
                        />

                        {/* Badge */}
                        {product.badge && (
                          <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="absolute top-5 left-5 z-10"
                            style={{ transform: 'translateZ(30px)' }}
                          >
                            <Badge className={`${badge.bg} ${badge.text} text-xs font-bold px-4 py-1.5 shadow-lg ${badge.glow} rounded-full`}>
                              {product.badge}
                            </Badge>
                          </motion.div>
                        )}

                        {/* Product Image with 3D hover */}
                        <motion.div
                          whileHover={{ scale: 1.15, rotate: -2 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                          className="relative w-36 h-60 sm:w-40 sm:h-68"
                          style={{ transform: 'translateZ(40px)' }}
                        >
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-contain drop-shadow-2xl"
                          />
                        </motion.div>

                        {/* Quick add overlay */}
                        <div
                          className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/30 to-transparent h-20 flex items-end justify-center pb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{ transform: 'translateZ(20px)' }}
                        >
                          <motion.div whileTap={{ scale: 0.9 }}>
                            <Button
                              size="sm"
                              className="bg-white/90 text-green-700 hover:bg-white font-bold rounded-full px-5 shadow-lg text-xs"
                              onClick={(e) => handleAddToCart(e, product)}
                            >
                              <Plus className="h-3.5 w-3.5 mr-1" />
                              Tambah Cepat
                            </Button>
                          </motion.div>
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="p-6" style={{ transform: 'translateZ(15px)' }}>
                        <div className="flex items-center gap-1 mb-3">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: i * 0.1 }}
                            >
                              <Star
                                className={`h-4 w-4 ${
                                  i < Math.floor(product.rating)
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-gray-200'
                                }`}
                              />
                            </motion.div>
                          ))}
                          <span className="text-xs text-gray-400 ml-1.5 font-medium">({product.rating})</span>
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
                        <p className="text-sm text-gray-500 mb-1">Rasa {product.flavor}</p>
                        <p className="text-xs text-gray-400 mb-4">{product.volume} / botol</p>

                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-black text-green-700">
                            Rp {product.price.toLocaleString('id-ID')}
                          </span>
                          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Button
                              size="sm"
                              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-full px-5 shadow-lg shadow-green-200/50 font-semibold"
                              onClick={(e) => handleAddToCart(e, product)}
                            >
                              <Plus className="h-4 w-4 mr-1.5" />
                              Keranjang
                            </Button>
                          </motion.div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
