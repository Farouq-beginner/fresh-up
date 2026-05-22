'use client';

import { useAppStore } from '@/lib/store';
import Header from '@/components/header';
import HeroCarousel from '@/components/hero-carousel';
import FeaturesSection from '@/components/features-section';
import PromoSection from '@/components/promo-section';
import ProductCatalog from '@/components/product-catalog';
import ProductDetail from '@/components/product-detail';
import CartDrawer from '@/components/cart-drawer';
import FreeProductPicker from '@/components/free-product-picker';
import PromoConfirmDialog from '@/components/promo-confirm-dialog';
import CheckoutView from '@/components/checkout-view';
import OrderHistory from '@/components/order-history';
import AboutUs from '@/components/about-us';
import AdminDashboard from '@/components/admin-dashboard';
import Footer from '@/components/footer';
import LandingPage from '@/components/landing-page';
import ProfileView from '@/components/profile-view';
import LoginView from '@/components/auth/login-view';
import RegisterView from '@/components/auth/register-view';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';

function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  const openWhatsApp = () => {
    const msg = encodeURIComponent('Halo FreshUp! Saya ingin bertanya tentang produk FreshUp.');
    window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.9 }}
            className="bg-white text-gray-800 text-sm font-semibold px-4 py-2 rounded-xl shadow-lg border border-gray-100"
          >
            Chat via WhatsApp 💬
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 200, damping: 15 }}
        onClick={openWhatsApp}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="relative w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30 hover:shadow-green-500/50 transition-all duration-300 group"
        aria-label="Chat WhatsApp"
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-20" />
        {/* Second pulse */}
        <span className="absolute inset-0 rounded-full bg-green-400/40 animate-pulse" />
        <svg
          className="h-7 w-7 text-white relative z-10 group-hover:scale-110 transition-transform"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </motion.button>
    </div>
  );
}

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-6 z-50 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-gray-200 hover:bg-green-50 hover:border-green-200 transition-all group"
          aria-label="Kembali ke atas"
        >
          <ArrowUp className="h-5 w-5 text-gray-500 group-hover:text-green-600 transition-colors" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// Smooth fade transition for all view changes
const viewTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
};

// Slide + fade for inner shop views
const shopPageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
};

export default function HomePage() {
  const view = useAppStore((s) => s.view);
  const setView = useAppStore((s) => s.setView);
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const userRole = useAppStore((s) => s.userRole);
  const sessionStatus = useAppStore((s) => s.sessionStatus);

  // CONSOLIDATED view redirect logic
  // All view changes based on auth state happen here, NOT in useSessionSync
  useEffect(() => {
    if (isAuthenticated) {
      // Authenticated user should never be on landing/login/register
      if (view === 'landing' || view === 'login' || view === 'register') {
        if (userRole === 'ADMIN') {
          setView('admin');
        } else {
          setView('home');
        }
      }
    } else if (sessionStatus === 'unauthenticated') {
      // Unauthenticated user should only be on public views
      if (view !== 'landing' && view !== 'login' && view !== 'register') {
        setView('landing');
      }
    }
  }, [isAuthenticated, userRole, view, setView, sessionStatus]);

  // While session is loading, show a loading screen to prevent flashing landing page
  if (sessionStatus === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-orange-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" />
          <span className="text-green-600 font-bold text-lg">
            <span className="text-green-600">Fresh</span><span className="text-orange-500">Up</span>
          </span>
        </motion.div>
      </div>
    );
  }

  // Full-page standalone views (landing, login, register, admin)
  const isStandaloneView = view === 'landing' || view === 'login' || view === 'register';

  return (
    <AnimatePresence mode="wait">
      {/* ===== STANDALONE FULL-PAGE VIEWS ===== */}
      {view === 'landing' && (
        <motion.div key="landing" {...viewTransition}>
          <LandingPage />
        </motion.div>
      )}

      {view === 'login' && (
        <motion.div key="login" {...viewTransition}>
          <LoginView />
        </motion.div>
      )}

      {view === 'register' && (
        <motion.div key="register" {...viewTransition}>
          <RegisterView />
        </motion.div>
      )}

      {view === 'admin' && (
        <motion.div key="admin" {...viewTransition} className="min-h-screen flex flex-col bg-white">
          <Header />
          <main className="flex-1 pt-16">
            <AdminDashboard />
          </main>
          <Footer />
        </motion.div>
      )}

      {/* ===== MAIN SHOP LAYOUT ===== */}
      {!isStandaloneView && (
        <motion.div key="shop" {...viewTransition} className="min-h-screen flex flex-col bg-white">
          <Header />
          <CartDrawer />
          <FreeProductPicker />
          <PromoConfirmDialog />
          <WhatsAppButton />
          <ScrollToTopButton />

          <main className="flex-1 pt-16">
            <AnimatePresence mode="wait">
              {view === 'home' && (
                <motion.div key="home" {...shopPageTransition}>
                  <HeroCarousel />
                  <FeaturesSection />
                  <PromoSection />
                  <ProductCatalog />
                </motion.div>
              )}

              {view === 'product' && (
                <motion.div key="product" {...shopPageTransition}>
                  <ProductDetail />
                </motion.div>
              )}

              {view === 'checkout' && (
                <motion.div key="checkout" {...shopPageTransition}>
                  <CheckoutView />
                </motion.div>
              )}

              {view === 'orders' && (
                <motion.div key="orders" {...shopPageTransition}>
                  <OrderHistory />
                </motion.div>
              )}

              {view === 'about' && (
                <motion.div key="about" {...shopPageTransition}>
                  <AboutUs />
                </motion.div>
              )}

              {view === 'profile' && (
                <motion.div key="profile" {...shopPageTransition}>
                  <ProfileView />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
