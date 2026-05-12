'use client';

import { useAppStore } from '@/lib/store';
import Header from '@/components/header';
import HeroSection from '@/components/hero-section';
import FeaturesSection from '@/components/features-section';
import ProductCatalog from '@/components/product-catalog';
import ProductDetail from '@/components/product-detail';
import CartDrawer from '@/components/cart-drawer';
import CheckoutView from '@/components/checkout-view';
import OrderHistory from '@/components/order-history';
import Footer from '@/components/footer';
import { AnimatePresence, motion } from 'framer-motion';

export default function HomePage() {
  const view = useAppStore((s) => s.view);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <CartDrawer />

      <main className="flex-1 pt-16">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <HeroSection />
              <FeaturesSection />
              <ProductCatalog />
            </motion.div>
          )}

          {view === 'product' && (
            <motion.div
              key="product"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ProductDetail />
            </motion.div>
          )}

          {view === 'checkout' && (
            <motion.div
              key="checkout"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CheckoutView />
            </motion.div>
          )}

          {view === 'orders' && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <OrderHistory />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
