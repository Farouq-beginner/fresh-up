'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  const openWhatsApp = () => {
    const msg = encodeURIComponent('Halo FreshUp! Saya ingin bertanya tentang produk FreshUp.');
    window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-900/30">
                <Image
                  src="/products/logo.png"
                  alt="FreshUp Logo"
                  width={26}
                  height={26}
                  className="object-contain"
                />
              </div>
              <span className="text-2xl font-extrabold text-white">FreshUp</span>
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
              {['Beranda', 'Produk', 'Promo', 'Tentang Kami'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm hover:text-green-400 transition-colors duration-200 hover:translate-x-1 inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Produk
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm hover:text-green-400 transition-colors inline-block">
                  🍊 Orange Fresh
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-green-400 transition-colors inline-block">
                  🍓 Strawberry Blast
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-green-400 transition-colors inline-block">
                  🥭 Mango Boost
                </a>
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
                <span>Jl. Buah Segar No. 123, Jakarta Selatan</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 shrink-0 text-green-400" />
                <span>021-1234-5678</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 shrink-0 text-green-400" />
                <span>hello@freshup.id</span>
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
