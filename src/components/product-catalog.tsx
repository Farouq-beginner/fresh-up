'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: {
    opacity: 1, y: 0, scale: 1,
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
      className="py-8 sm:py-20 md:py-28 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5 sm:mb-16"
        >
          <span className="inline-block bg-green-50 text-green-700 text-[10px] sm:text-sm font-bold px-3 sm:px-4 py-1 sm:py-1.5 rounded-full mb-2 sm:mb-4">
            🍹 Pilihan Rasa
          </span>
          <h2 className="text-lg sm:text-3xl md:text-5xl font-black text-gray-900 mb-1 sm:mb-4">
            Pilihan Rasa <span><span className="text-green-600">Fresh</span><span className="text-orange-500">Up!</span></span>
          </h2>
          <p className="text-gray-500 text-xs sm:text-lg">Temukan varian favorit Anda</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-6 lg:gap-8"
        >
          {PRODUCTS.map((product) => {
            const badge = badgeColors[product.badge || ''] || badgeColors['New'];
            return (
              <motion.div key={product.id} variants={cardVariants}>
                <motion.div
                  whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div
                    className="group cursor-pointer overflow-hidden rounded-2xl sm:rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500"
                    onClick={() => selectProduct(product)}
                    style={{ padding: 0, margin: 0 }}
                  >
                    {/* Product Image Area - no extra padding/margin above */}
                    <div
                      className="relative h-36 sm:h-72 md:h-80 flex items-center justify-center overflow-hidden"
                      style={{
                        background: `linear-gradient(135deg, ${product.colorFrom}25, ${product.colorTo}45)`,
                        marginTop: 0,
                        paddingTop: 0,
                      }}
                    >
                      {/* Animated bg circles */}
                      <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -bottom-8 -right-8 sm:-bottom-12 sm:-right-12 w-32 h-32 sm:w-48 sm:h-48 rounded-full"
                        style={{ backgroundColor: product.colorFrom }}
                      />
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.15, 0.05] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                        className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 w-24 h-24 sm:w-36 sm:h-36 rounded-full"
                        style={{ backgroundColor: product.colorTo }}
                      />

                      {/* Glass on hover */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)' }} />
                      <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none" style={{ background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.3) 44%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.3) 56%, transparent 65%)' }} />
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 25%, transparent 50%)' }} />

                      {/* Badge */}
                      {product.badge && (
                        <div className="absolute top-2 left-2 sm:top-5 sm:left-5 z-10">
                          <Badge className={`${badge.bg} ${badge.text} text-[9px] sm:text-xs font-bold px-1.5 sm:px-4 py-0.5 sm:py-1.5 shadow-lg ${badge.glow} rounded-full border-0`}>
                            {product.badge}
                          </Badge>
                        </div>
                      )}

                      {/* Product Image */}
                      <motion.div whileHover={{ scale: 1.1 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }} className="relative w-14 h-24 sm:w-36 sm:h-60 md:w-40 md:h-68 z-10">
                        <Image src={product.image} alt={product.name} fill className="object-contain drop-shadow-2xl" />
                      </motion.div>

                      {/* Quick add overlay */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/30 to-transparent h-12 sm:h-20 flex items-end justify-center pb-1.5 sm:pb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                        <Button size="sm" className="bg-white/90 text-green-700 hover:bg-white font-bold rounded-full px-3 sm:px-5 shadow-lg text-[10px] sm:text-xs" onClick={(e) => handleAddToCart(e, product)}>
                          <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5 mr-0.5 sm:mr-1" />
                          Tambah
                        </Button>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-2 sm:p-6 bg-white">
                      <div className="flex items-center gap-0.5 sm:gap-1 mb-0.5 sm:mb-3">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`h-2.5 w-2.5 sm:h-4 sm:w-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} />
                        ))}
                        <span className="text-[8px] sm:text-xs text-gray-400 ml-0.5 sm:ml-1.5 font-medium">({product.rating})</span>
                      </div>
                      <h3 className="text-[11px] sm:text-xl font-bold text-gray-900 mb-0 sm:mb-1 truncate">{product.name}</h3>
                      <p className="text-[9px] sm:text-sm text-gray-500 mb-0 sm:mb-1">Rasa {product.flavor}</p>
                      <p className="text-[9px] sm:text-xs text-gray-400 mb-1.5 sm:mb-4">{product.volume} / botol</p>
                      <div className="flex items-center justify-between gap-1 sm:gap-2">
                        <span className="text-[11px] sm:text-2xl font-black text-green-700 whitespace-nowrap">Rp {product.price.toLocaleString('id-ID')}</span>
                        <Button size="sm" className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-full px-2 sm:px-5 shadow-lg shadow-green-200/50 font-semibold h-7 sm:h-9 text-[10px] sm:text-sm" onClick={(e) => handleAddToCart(e, product)}>
                          <Plus className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-1.5" />
                          <span className="hidden sm:inline">Keranjang</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
