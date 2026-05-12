'use client';

import Image from 'next/image';
import { ShoppingBag, Menu, Home, ShoppingBagIcon, Tag, ClipboardList } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  { label: 'Beranda', icon: Home, action: 'hero' as const },
  { label: 'Produk', icon: ShoppingBagIcon, action: 'products' as const },
  { label: 'Promo', icon: Tag, action: 'promo' as const },
  { label: 'Pesanan', icon: ClipboardList, action: 'orders' as const },
];

export default function Header() {
  const { setView, setCartOpen, selectProduct } = useAppStore();
  const cartCount = useAppStore((s) => s.cart.reduce((c, i) => c + i.quantity, 0));
  const view = useAppStore((s) => s.view);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (action: string) => {
    setMobileMenuOpen(false);

    if (action === 'orders') {
      setView('orders');
      return;
    }

    // If not on home view, switch back first
    if (view !== 'home') {
      selectProduct(null);
      setView('home');
      // Wait for view transition then scroll
      setTimeout(() => {
        scrollToSection(action);
      }, 400);
    } else {
      scrollToSection(action);
    }
  };

  const scrollToSection = (section: string) => {
    if (section === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section === 'products') {
      const el = document.getElementById('product-catalog');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'promo') {
      const el = document.getElementById('promo-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-green-100/50 border-b border-green-100/50'
          : 'bg-white/80 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-2.5"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-md shadow-green-200">
              <Image
                src="/products/logo.png"
                alt="FreshUp"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
            <span className="text-xl font-extrabold bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
              FreshUp
            </span>
          </motion.button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <motion.button
                  key={link.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleNavClick(link.action)}
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-gray-600 hover:text-green-600 hover:bg-green-50/80 rounded-xl transition-all duration-200"
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </motion.button>
              );
            })}
          </nav>

          {/* Cart + Mobile Menu */}
          <div className="flex items-center gap-2">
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
                    <SheetTitle className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                        <Image
                          src="/products/logo.png"
                          alt="FreshUp"
                          width={28}
                          height={28}
                          className="object-contain"
                        />
                      </div>
                      <span className="text-lg font-bold text-white">FreshUp</span>
                    </SheetTitle>
                  </SheetHeader>
                  <p className="text-green-100 text-sm mt-2">Segarnya Hidup Sehat</p>
                </div>
                <div className="flex flex-col gap-1 p-4">
                  {navLinks.map((link, i) => {
                    const Icon = link.icon;
                    return (
                      <motion.button
                        key={link.label}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        onClick={() => handleNavClick(link.action)}
                        className="flex items-center gap-3 px-4 py-3.5 text-left text-base font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all duration-200"
                      >
                        <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                          <Icon className="h-4 w-4 text-green-600" />
                        </div>
                        {link.label}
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
