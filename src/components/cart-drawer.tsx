'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/lib/store';

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateCartQuantity, removeFromCart, setView, selectProduct, getCartTotal } = useAppStore();

  const total = getCartTotal();
  const shipping = total >= 50000 ? 0 : 10000;
  const grandTotal = total + shipping;

  const handleCheckout = () => {
    setCartOpen(false);
    setView('checkout');
  };

  const handleContinueShopping = () => {
    setCartOpen(false);
    selectProduct(null);
    setView('home');
  };

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0 bg-gradient-to-b from-white to-gray-50">
        <SheetHeader className="p-6 pb-4 border-b bg-white">
          <SheetTitle className="flex items-center gap-2 text-green-700">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <ShoppingBag className="h-4 w-4 text-green-600" />
            </div>
            Keranjang Belanja
            {cart.length > 0 && (
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">
                {cart.length} item
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center h-full text-center"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="w-28 h-28 bg-gradient-to-br from-green-50 to-emerald-50 rounded-full flex items-center justify-center mb-6 shadow-inner"
              >
                <ShoppingBag className="h-12 w-12 text-green-200" />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Keranjang Kosong</h3>
              <p className="text-sm text-gray-500 mb-6">
                Belum ada produk dalam keranjang Anda
              </p>
              <Button
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-50 font-semibold rounded-xl px-6"
                onClick={handleContinueShopping}
              >
                Lanjut Belanja
              </Button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div
                    key={item.productId}
                    layout
                    initial={{ opacity: 0, x: 30, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -30, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    className="flex gap-4 bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
                  >
                    {/* Product Image */}
                    <div
                      className="w-16 h-20 rounded-xl overflow-hidden shrink-0 flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${item.product.colorFrom}30, ${item.product.colorTo}45)`,
                      }}
                    >
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        width={40}
                        height={60}
                        className="object-contain"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm text-gray-900 truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-gray-500 mb-2">
                        Rp {item.product.price.toLocaleString('id-ID')}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center bg-gray-50 rounded-lg overflow-hidden">
                          <motion.button
                            whileTap={{ scale: 0.8 }}
                            className="h-7 w-7 flex items-center justify-center hover:bg-green-50 transition-colors"
                            onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3 text-gray-600" />
                          </motion.button>
                          <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                          <motion.button
                            whileTap={{ scale: 0.8 }}
                            className="h-7 w-7 flex items-center justify-center hover:bg-green-50 transition-colors"
                            onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3 text-gray-600" />
                          </motion.button>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.8 }}
                          onClick={() => removeFromCart(item.productId)}
                          className="text-gray-300 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right shrink-0 self-center">
                      <span className="font-bold text-sm text-green-700">
                        Rp {(item.product.price * item.quantity).toLocaleString('id-ID')}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Footer with totals */}
        {cart.length > 0 && (
          <SheetFooter className="border-t bg-white p-6 pt-4 space-y-4">
            <div className="w-full space-y-2.5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-semibold">Rp {total.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Ongkir</span>
                <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : ''}`}>
                  {shipping === 0 ? 'GRATIS 🎉' : `Rp ${shipping.toLocaleString('id-ID')}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-gray-400">Gratis ongkir untuk pesanan di atas Rp 50.000</p>
              )}
              <Separator />
              <div className="flex justify-between font-black text-xl">
                <span>Total</span>
                <span className="text-green-700">Rp {grandTotal.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full">
              <Button
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold h-13 rounded-2xl shadow-lg shadow-green-200/50 text-base"
                onClick={handleCheckout}
              >
                Checkout
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>

            <Button
              variant="ghost"
              className="w-full text-green-600 hover:bg-green-50 font-semibold"
              onClick={handleContinueShopping}
            >
              Lanjut Belanja
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
