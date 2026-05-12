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
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0">
        <SheetHeader className="p-6 pb-4 border-b">
          <SheetTitle className="flex items-center gap-2 text-green-700">
            <ShoppingBag className="h-5 w-5" />
            Keranjang Belanja
          </SheetTitle>
        </SheetHeader>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="h-10 w-10 text-green-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Keranjang Kosong</h3>
              <p className="text-sm text-gray-500 mb-4">
                Belum ada produk dalam keranjang Anda
              </p>
              <Button
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-50"
                onClick={handleContinueShopping}
              >
                Lanjut Belanja
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div
                    key={item.productId}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex gap-3 bg-gray-50 rounded-xl p-3"
                  >
                    {/* Product Image */}
                    <div
                      className="w-16 h-20 rounded-lg overflow-hidden shrink-0 flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${item.product.colorFrom}33, ${item.product.colorTo}44)`,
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
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
                          <button
                            className="h-7 w-7 flex items-center justify-center hover:bg-gray-100 transition-colors"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.quantity - 1)
                            }
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            className="h-7 w-7 flex items-center justify-center hover:bg-gray-100 transition-colors"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.quantity + 1)
                            }
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right shrink-0">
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
          <SheetFooter className="border-t p-6 pt-4 space-y-4">
            <div className="w-full space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">Rp {total.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Ongkir</span>
                <span className={`font-medium ${shipping === 0 ? 'text-green-600' : ''}`}>
                  {shipping === 0 ? 'GRATIS' : `Rp ${shipping.toLocaleString('id-ID')}`}
                </span>
              </div>
              {shipping === 0 && (
                <p className="text-xs text-green-600">🎉 Gratis ongkir untuk pesanan di atas Rp 50.000</p>
              )}
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-green-700">Rp {grandTotal.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <Button
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold h-12 rounded-xl"
              onClick={handleCheckout}
            >
              Checkout
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              className="w-full text-green-600 hover:bg-green-50"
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
