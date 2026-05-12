'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Plus, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useAppStore } from '@/lib/store';
import { PRODUCTS, Product } from '@/lib/types';
import { toast } from 'sonner';

const badgeColors: Record<string, string> = {
  'Best Seller': 'bg-orange-500 text-white border-orange-600',
  Popular: 'bg-pink-500 text-white border-pink-600',
  New: 'bg-amber-500 text-white border-amber-600',
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function ProductCatalog() {
  const { selectProduct, addToCart } = useAppStore();

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} ditambahkan ke keranjang!`, {
      description: `${product.flavor} - Rp ${product.price.toLocaleString('id-ID')}`,
    });
  };

  return (
    <section id="product-catalog" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
            Pilihan Rasa <span className="text-green-600">FreshUp!</span>
          </h2>
          <p className="text-gray-500 text-lg">Temukan varian favorit Anda</p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {PRODUCTS.map((product) => (
            <motion.div key={product.id} variants={cardVariants}>
              <Card
                className="group cursor-pointer overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl"
                onClick={() => selectProduct(product)}
              >
                <CardContent className="p-0">
                  {/* Product Image Area */}
                  <div
                    className="relative h-64 sm:h-72 flex items-center justify-center overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${product.colorFrom}33, ${product.colorTo}55)`,
                    }}
                  >
                    {/* Badge */}
                    {product.badge && (
                      <div className="absolute top-4 left-4 z-10">
                        <Badge className={`${badgeColors[product.badge] || ''} text-xs font-bold px-3 py-1`}>
                          {product.badge}
                        </Badge>
                      </div>
                    )}

                    {/* Product Image */}
                    <div className="relative w-32 h-56 sm:w-36 sm:h-64 group-hover:scale-110 transition-transform duration-500">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain drop-shadow-lg"
                      />
                    </div>

                    {/* Decorative circles */}
                    <div
                      className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full opacity-20"
                      style={{ backgroundColor: product.colorFrom }}
                    />
                    <div
                      className="absolute -top-4 -left-4 w-20 h-20 rounded-full opacity-10"
                      style={{ backgroundColor: product.colorTo }}
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-5">
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                      <span className="text-xs text-gray-500 ml-1">({product.rating})</span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-500 mb-1">Rasa {product.flavor}</p>
                    <p className="text-xs text-gray-400 mb-3">{product.volume} / botol</p>

                    <div className="flex items-center justify-between">
                      <span className="text-xl font-extrabold text-green-700">
                        Rp {product.price.toLocaleString('id-ID')}
                      </span>
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white rounded-full px-4"
                        onClick={(e) => handleAddToCart(e, product)}
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        Keranjang
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
