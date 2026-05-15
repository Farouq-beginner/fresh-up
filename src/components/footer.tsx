'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { useAppStore } from '@/lib/store';

export default function Footer() {
  const { setView, selectProduct } = useAppStore();

  const openWhatsApp = () => {
    const msg = encodeURIComponent('Halo FreshUp! Saya ingin bertanya tentang produk FreshUp.');
    window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
  };

  const scrollToSection = (sectionId: string) => {
    selectProduct(null);
    setView('home');
    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          const headerOffset = 80;
          const elementPosition = el.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 400);
    });
  };

  const goToAbout = () => {
    selectProduct(null);
    setView('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 mt-auto">
      {/* Top wave */}
      <div className="absolute -top-1 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full h-auto fill-gray-900" preserveAspectRatio="none">
          <path d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,20 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center">
                <Image
                  src="/products/logo-no-bg.png"
                  alt="FreshUp Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <span className="text-2xl font-extrabold tracking-tight">
                <span className="text-green-400">Fresh</span><span className="text-orange-400">Up</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 mb-5 leading-relaxed">
              <span className="text-green-400 font-bold">SEGARNYA HIDUP SEHAT</span>
              <br />
              Minuman buah segar 100% asli, rendah gula, tanpa pengawet.
            </p>
            {/* WhatsApp in footer */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={openWhatsApp}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-green-900/30 transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              Chat WhatsApp
            </motion.button>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Menu
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Beranda', section: 'promo-section' },
                { label: 'Promo', section: 'promo-section' },
                { label: 'Produk', section: 'product-catalog' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollToSection(item.section)}
                    className="text-sm hover:text-green-400 transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={goToAbout}
                  className="text-sm hover:text-green-400 transition-colors duration-200 hover:translate-x-1 inline-block"
                >
                  Tentang Kami
                </button>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Produk
            </h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('product-catalog')}
                  className="text-sm hover:text-green-400 transition-colors inline-block"
                >
                  🍊 Orange Fresh
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('product-catalog')}
                  className="text-sm hover:text-green-400 transition-colors inline-block"
                >
                  🍓 Strawberry Blast
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('product-catalog')}
                  className="text-sm hover:text-green-400 transition-colors inline-block"
                >
                  🥭 Mango Boost
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Hubungi Kami
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-green-400" />
                <span>Universitas Negeri Surabaya, Kampus Ketintang, Jl. Ketintang, Gayungan, Surabaya</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 shrink-0 text-green-400" />
                <span>031-8296-427</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 shrink-0 text-green-400" />
                <span>hello@freshup-unesa.id</span>
              </li>
              <li>
                <button
                  onClick={openWhatsApp}
                  className="flex items-center gap-3 text-sm text-green-400 hover:text-green-300 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span className="font-semibold">WhatsApp Kami</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} FreshUp. Semua hak dilindungi.
          </p>
          <div className="flex items-center gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-green-400 transition-colors">
              Kebijakan Privasi
            </a>
            <a href="#" className="hover:text-green-400 transition-colors">
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
