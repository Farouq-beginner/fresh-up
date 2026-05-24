'use client';

import Image from 'next/image';
import { ShoppingBag, Menu, Home, ShoppingBagIcon, Tag, ClipboardList, LogOut, User, Shield } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useAppStore } from '@/lib/store';

const navLinks = [
  { label: 'Beranda', icon: Home, section: 'home-carousel' },
  { label: 'Promo', icon: Tag, section: 'promo-section' },
  { label: 'Produk', icon: ShoppingBagIcon, section: 'product-catalog' },
  { label: 'Pesanan', icon: ClipboardList, section: '' },
];

export default function Header() {
  const { setView, setCartOpen, selectProduct, clearAuth, setAuth } = useAppStore();
  const cartCount = useAppStore((s) => s.cart.reduce((c, i) => c + i.quantity, 0));
  const view = useAppStore((s) => s.view);
  // Use Zustand auth state for immediate UI updates
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const userName = useAppStore((s) => s.userName);
  const userEmail = useAppStore((s) => s.userEmail);
  const userRole = useAppStore((s) => s.userRole);
  const isAdmin = userRole === 'ADMIN';

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const navInProgressRef = useRef(false);
  const pendingScrollRef = useRef<string | null>(null);
  const scrollPollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const profileFetchedRef = useRef(false);

  // Reset profile fetch flag when auth state changes
  useEffect(() => {
    if (!isAuthenticated) {
      profileFetchedRef.current = false;
    }
  }, [isAuthenticated]);

  // Self-healing: if authenticated but name is empty, fetch from profile API
  useEffect(() => {
    if (isAuthenticated && !userName && !profileFetchedRef.current) {
      profileFetchedRef.current = true;
      fetch('/api/user/profile')
        .then((res) => res.ok ? res.json() : null)
        .then((data) => {
          if (data?.name) {
            setAuth({ name: data.name, email: data.email || userEmail, role: data.role || userRole });
          }
        })
        .catch(() => {
          // Silently fail - useSessionSync will retry
          profileFetchedRef.current = false;
        });
    }
  }, [isAuthenticated, userName, setAuth, userEmail, userRole]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Poll for element and scroll when found
  const pollAndScroll = useCallback((sectionId: string) => {
    if (scrollPollRef.current) {
      clearInterval(scrollPollRef.current);
      scrollPollRef.current = null;
    }

    let attempts = 0;
    const maxAttempts = 30; // 3 seconds max

    scrollPollRef.current = setInterval(() => {
      attempts++;

      if (sectionId === 'home-carousel' || sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        clearInterval(scrollPollRef.current!);
        scrollPollRef.current = null;
        pendingScrollRef.current = null;
        setTimeout(() => { navInProgressRef.current = false; }, 600);
        return;
      }

      const el = document.getElementById(sectionId);
      if (el) {
        const headerOffset = 80;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        clearInterval(scrollPollRef.current!);
        scrollPollRef.current = null;
        pendingScrollRef.current = null;
        setTimeout(() => { navInProgressRef.current = false; }, 600);
      } else if (attempts >= maxAttempts) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        clearInterval(scrollPollRef.current!);
        scrollPollRef.current = null;
        pendingScrollRef.current = null;
        setActiveSection('top');
        setTimeout(() => { navInProgressRef.current = false; }, 600);
      }
    }, 100);
  }, []);

  // Resume pending scroll when view changes to home
  useEffect(() => {
    if (view === 'home' && pendingScrollRef.current) {
      const section = pendingScrollRef.current;
      setTimeout(() => pollAndScroll(section), 50);
    }
  }, [view, pollAndScroll]);

  // Cleanup polling on unmount
  useEffect(() => {
    return () => {
      if (scrollPollRef.current) {
        clearInterval(scrollPollRef.current);
      }
    };
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    if (view !== 'home') return;

    const setupDelay = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (navInProgressRef.current) return;
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { rootMargin: '-80px 0px -50% 0px', threshold: 0 }
      );

      const sections = document.querySelectorAll('section[id]');
      sections.forEach((s) => observer.observe(s));

      const onScroll = () => {
        if (navInProgressRef.current) return;
        if (window.scrollY < 100) {
          setActiveSection('top');
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });

      observerRef.current = { observer, onScroll };
    }, 200);

    const observerRef: { current: { observer: IntersectionObserver; onScroll: () => void } | null } = { current: null };

    return () => {
      clearTimeout(setupDelay);
      if (observerRef.current) {
        observerRef.current.observer.disconnect();
        window.removeEventListener('scroll', observerRef.current.onScroll);
      }
    };
  }, [view]);

  const handleLogoClick = () => {
    setMobileMenuOpen(false);
    navInProgressRef.current = true;
    setActiveSection('top');
    pendingScrollRef.current = null;

    if (scrollPollRef.current) {
      clearInterval(scrollPollRef.current);
      scrollPollRef.current = null;
    }

    if (view === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => { navInProgressRef.current = false; }, 600);
    } else {
      selectProduct(null);
      setView('home');
      pendingScrollRef.current = 'home-carousel';
    }
  };

  const handleNavClick = (section: string) => {
    setMobileMenuOpen(false);
    navInProgressRef.current = true;

    if (scrollPollRef.current) {
      clearInterval(scrollPollRef.current);
      scrollPollRef.current = null;
    }

    if (section === '') {
      setActiveSection('top');
      pendingScrollRef.current = null;
      setView('orders');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      navInProgressRef.current = false;
      return;
    }

    if (section === 'home-carousel') {
      setActiveSection('top');
    } else {
      setActiveSection(section);
    }

    if (view !== 'home') {
      selectProduct(null);
      setView('home');
      pendingScrollRef.current = section;
    } else {
      pollAndScroll(section);
    }
  };

  const handleLogout = () => {
    signOut({ redirect: false });
    clearAuth();
    setMobileMenuOpen(false);
    setView('landing');
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-2xl shadow-lg shadow-green-100/40 border-b border-green-100/50'
          : 'bg-white/70 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogoClick}
            className="flex items-center gap-2.5"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center">
              <Image
                src="/products/logo-no-bg.png"
                alt="FreshUp"
                width={36}
                height={36}
                className="object-contain"
              />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              <span className="text-green-600">Fresh</span><span className="text-orange-500">Up</span>
            </span>
          </motion.button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 p-1 bg-gray-50/80 rounded-2xl border border-gray-100/80">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isBerandaActive = link.section === 'home-carousel' && (activeSection === 'top' || activeSection === 'home-carousel');
              const isActive = view === 'home' && (isBerandaActive || (link.section !== 'home-carousel' && link.section === activeSection));
              const isPesanan = link.section === '';
              const isOrdersActive = view === 'orders' && isPesanan;
              const active = isActive || isOrdersActive;
              return (
                <motion.button
                  key={link.label}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleNavClick(link.section)}
                  className={`relative flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-500 ease-out ${
                    active
                      ? 'text-green-700 bg-white shadow-md shadow-green-100/50'
                      : 'text-gray-500 hover:text-green-600 hover:bg-white/60'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-xl border border-green-200/50"
                      style={{
                        background: 'rgba(255, 255, 255, 0.7)',
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                      }}
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  {active && (
                    <motion.div
                      layoutId="activeNavDot"
                      className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-6 h-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <motion.span
                    animate={{ 
                      scale: active ? 1.1 : 1,
                      rotate: active ? [0, -10, 10, 0] : 0,
                    }}
                    transition={{ duration: 0.4 }}
                    className="relative z-10"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.span>
                  <span className="relative z-10">{link.label}</span>
                </motion.button>
              );
            })}
          </nav>

          {/* Cart + Auth + Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Auth - Desktop */}
            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-2">
                {isAdmin && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setView('admin')}
                    className="text-orange-600 hover:bg-orange-50 hover:text-orange-700 font-semibold rounded-xl"
                  >
                    <Shield className="h-4 w-4 mr-1" />
                    Admin
                  </Button>
                )}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setView('profile')}
                  className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-xl border border-green-100 hover:bg-green-100 hover:border-green-200 transition-colors cursor-pointer"
                  title="Lihat Profil"
                >
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white">{userName ? userName.charAt(0).toUpperCase() : (userEmail ? userEmail.charAt(0).toUpperCase() : 'U')}</span>
                  </div>
                  <span className="text-sm font-semibold text-green-700 max-w-[100px] truncate">{userName || userEmail || 'User'}</span>
                </motion.button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleLogout}
                  className="hover:bg-red-50 rounded-xl h-9 w-9"
                  title="Keluar"
                >
                  <LogOut className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setView('login')}
                className="hidden md:flex rounded-xl border-green-200 text-green-600 hover:bg-green-50 font-semibold"
              >
                <User className="h-4 w-4 mr-1" />
                Masuk
              </Button>
            )}

            {/* Cart Button */}
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-green-50 rounded-xl h-10 w-10"
                onClick={() => setCartOpen(true)}
              >
                <ShoppingBag className="h-5 w-5 text-green-700" />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                    >
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-[10px] font-bold rounded-full shadow-md shadow-green-200">
                        {cartCount}
                      </Badge>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>
            </motion.div>

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button variant="ghost" size="icon" className="md:hidden hover:bg-green-50 rounded-xl h-10 w-10">
                    <Menu className="h-5 w-5 text-green-700" />
                  </Button>
                </motion.div>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0">
                <div className="bg-gradient-to-b from-green-600 to-emerald-700 p-6">
                  <SheetHeader>
                    <SheetTitle className="flex items-center gap-3 cursor-pointer" onClick={handleLogoClick}>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center">
                        <Image
                          src="/products/logo-no-bg.png"
                          alt="FreshUp"
                          width={36}
                          height={36}
                          className="object-contain"
                        />
                      </div>
                      <span className="text-lg font-bold text-white tracking-tight">
                        <span className="text-green-300">Fresh</span><span className="text-orange-300">Up</span>
                      </span>
                    </SheetTitle>
                  </SheetHeader>
                  <p className="text-green-100 text-sm mt-2">Segarnya Hidup Sehat</p>
                </div>
                <div className="flex flex-col gap-1 p-4">
                  {/* Auth section in mobile */}
                  {isAuthenticated ? (
                    <div className="mb-4">
                      <button
                        onClick={() => { setMobileMenuOpen(false); setView('profile'); }}
                        className="w-full p-3 bg-green-50 rounded-xl border border-green-100 hover:bg-green-100 hover:border-green-200 transition-colors text-left mb-2"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                            <span className="text-sm font-bold text-white">{userName ? userName.charAt(0).toUpperCase() : (userEmail ? userEmail.charAt(0).toUpperCase() : 'U')}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-green-700 truncate">{userName || 'Memuat...'}</p>
                            <p className="text-xs text-green-600 truncate">{userEmail}</p>
                          </div>
                        </div>
                      </button>
                      <div className="flex gap-2">
                        {isAdmin && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => { setMobileMenuOpen(false); setView('admin'); }}
                            className="flex-1 text-orange-600 border-orange-200 hover:bg-orange-50 text-xs h-8"
                          >
                            <Shield className="h-3 w-3 mr-1" />
                            Admin
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleLogout}
                          className="flex-1 text-red-600 border-red-200 hover:bg-red-50 text-xs h-8"
                        >
                          <LogOut className="h-3 w-3 mr-1" />
                          Keluar
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="mb-4">
                      <Button
                        onClick={() => { setMobileMenuOpen(false); setView('login'); }}
                        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl"
                      >
                        <User className="h-4 w-4 mr-2" />
                        Masuk Akun
                      </Button>
                    </div>
                  )}

                  {navLinks.map((link, i) => {
                    const Icon = link.icon;
                    const isPesanan = link.section === '';
                    const isBerandaActive = link.section === 'home-carousel' && (activeSection === 'top' || activeSection === 'home-carousel');
                    const isSectionActive = view === 'home' && (isBerandaActive || (link.section !== 'home-carousel' && link.section === activeSection));
                    const isOrdersActive = view === 'orders' && isPesanan;
                    const isActive = isSectionActive || isOrdersActive;
                    return (
                      <motion.button
                        key={link.label}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08, type: 'spring', stiffness: 200, damping: 20 }}
                        onClick={() => handleNavClick(link.section)}
                        className={`relative flex items-center gap-3 px-4 py-3.5 text-left text-base font-medium rounded-xl transition-all duration-300 ${
                          isActive
                            ? 'text-green-700 bg-green-50 shadow-sm'
                            : 'text-gray-700 hover:text-green-600 hover:bg-green-50/80'
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="mobileActiveNav"
                            className="absolute inset-0 rounded-xl border border-green-200/40"
                            style={{
                              background: 'rgba(255, 255, 255, 0.5)',
                              backdropFilter: 'blur(4px)',
                              WebkitBackdropFilter: 'blur(4px)',
                            }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                          />
                        )}
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center relative z-10 ${
                          isActive ? 'bg-green-100' : 'bg-green-50'
                        }`}>
                          <Icon className={`h-4 w-4 ${isActive ? 'text-green-700' : 'text-green-600'}`} />
                        </div>
                        <span className="relative z-10">{link.label}</span>
                        {isActive && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="ml-auto w-2 h-2 rounded-full bg-green-500 relative z-10"
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
