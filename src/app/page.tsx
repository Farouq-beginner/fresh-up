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
import { MessageCircle } from 'lucide-react';

function WhatsAppButton() {
  const openWhatsApp = () => {
    const msg = encodeURIComponent('Halo FreshUp! Saya ingin bertanya tentang produk FreshUp.');
    window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
  };

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 200, damping: 15 }}
      onClick={openWhatsApp}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30 hover:shadow-green-500/50 transition-shadow group"
      aria-label="Chat WhatsApp"
    >
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-20" />
      <MessageCircle className="h-6 w-6 text-white relative z-10 group-hover:scale-110 transition-transform" />
    </motion.button>
  );
}

export default function HomePage() {
  const view = useAppStore((s) => s.view);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <CartDrawer />
      <WhatsAppButton />

      <main className="flex-1 pt-16">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <HeroSection />
              <FeaturesSection />
              <ProductCatalog />
            </motion.div>
          )}

          {view === 'product' && (
            <motion.div
              key="product"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductDetail />
            </motion.div>
          )}

          {view === 'checkout' && (
            <motion.div
              key="checkout"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <CheckoutView />
            </motion.div>
          )}

          {view === 'orders' && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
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
