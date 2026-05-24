'use client';

import { useState } from 'react';
import { signIn, getSession } from 'next-auth/react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useAppStore } from '@/lib/store';
import { toast } from 'sonner';
import { Mail, Lock, Loader2, ArrowRight, ArrowLeft } from 'lucide-react';
import Image from 'next/image';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function LoginView() {
  const { setView, setAuth } = useAppStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  /**
   * Fetch user profile from the server API.
   * This is more reliable than getSession() right after signIn()
   * because it uses the server-side session which is always consistent.
   */
  const fetchUserProfile = async (): Promise<{ name: string; email: string; role: string } | null> => {
    try {
      const res = await fetch('/api/user/profile');
      if (res.ok) {
        const data = await res.json();
        return { name: data.name || '', email: data.email || '', role: data.role || 'USER' };
      }
    } catch {
      // Profile API failed, fall back to session
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error('Email dan password harus diisi');
      return;
    }

    setLoading(true);

    try {
      const result = await signIn('credentials', {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (result?.ok) {
        // Try to get user data - prefer profile API (most reliable), then session, then form data
        let name = '';
        let emailVal = email.trim(); // Always have the form email as baseline
        let role = 'USER';

        // First: try the profile API (uses server-side session, always fresh)
        const profile = await fetchUserProfile();
        if (profile && profile.name) {
          name = profile.name;
          emailVal = profile.email || emailVal;
          role = profile.role;
        } else {
          // Fallback: try getSession()
          try {
            const session = await getSession();
            if (session?.user) {
              role = (session.user as { role?: string })?.role || 'USER';
              name = session.user.name || '';
              emailVal = session.user.email || emailVal;
            }
          } catch {
            // getSession failed too
          }
        }

        // Final fallback: if we still don't have a name, try profile API again after a short delay
        // (the session cookie might not be fully established yet)
        if (!name) {
          await new Promise((resolve) => setTimeout(resolve, 500));
          const retryProfile = await fetchUserProfile();
          if (retryProfile?.name) {
            name = retryProfile.name;
            emailVal = retryProfile.email || emailVal;
            role = retryProfile.role;
          }
        }

        // Set auth state in Zustand for immediate UI update
        setAuth({ name, email: emailVal, role });

        if (role === 'ADMIN') {
          toast.success('Selamat datang, Admin!');
          setView('admin');
        } else {
          toast.success('Berhasil masuk! 🎉');
          setView('home');
        }
      } else {
        const errorMsg = result?.error || 'Email atau password salah';
        toast.error(errorMsg);
      }
    } catch {
      toast.error('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-8">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-orange-50" />

      {/* Back button */}
      <button
        onClick={() => setView('landing')}
        className="absolute top-6 left-6 z-20 flex items-center gap-2 text-gray-500 hover:text-green-600 transition-colors font-medium text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali
      </button>

      {/* Decorative Floating Elements - CSS animations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-green-200/30 rounded-full blur-3xl animate-blob-1" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl animate-blob-2" />
      <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-emerald-200/20 rounded-full blur-2xl animate-blob-1" style={{ animationDelay: '2s', animationDuration: '10s' }} />

      {/* Small floating dots - CSS animations */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full animate-dot-float"
          style={{
            top: `${15 + i * 14}%`,
            left: `${10 + i * 15}%`,
            background: i % 2 === 0 ? 'rgba(34, 197, 94, 0.3)' : 'rgba(251, 146, 60, 0.3)',
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${3 + i * 0.5}s`,
          }}
        />
      ))}

      {/* Main Card */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative z-10 w-full max-w-md"
      >
        <Card className="border-0 shadow-2xl shadow-green-100/40 backdrop-blur-xl bg-white/80">
          <CardHeader className="text-center pb-2 pt-8 px-8">
            {/* Logo */}
            <motion.div variants={itemVariants} className="flex justify-center mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-orange-400 rounded-2xl blur-lg opacity-30" />
                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-200/50">
                  <Image
                    src="/products/logo-no-bg.png"
                    alt="FreshUp"
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <CardTitle className="text-2xl font-extrabold tracking-tight">
                <span className="text-green-600">Fresh</span>
                <span className="text-orange-500">Up</span>
              </CardTitle>
            </motion.div>

            <motion.div variants={itemVariants}>
              <CardDescription className="text-gray-500 mt-1.5 text-sm">
                Masuk ke akun Anda untuk melanjutkan
              </CardDescription>
            </motion.div>
          </CardHeader>

          <CardContent className="px-8 pb-8 pt-4">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
                  Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="nama@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12 bg-gray-50/80 border-gray-200 focus:border-green-400 focus:ring-green-400/20 rounded-xl transition-all duration-200"
                    disabled={loading}
                    autoComplete="email"
                  />
                </div>
              </motion.div>

              {/* Password Field */}
              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="password" className="text-sm font-semibold text-gray-700">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-12 bg-gray-50/80 border-gray-200 focus:border-green-400 focus:ring-green-400/20 rounded-xl transition-all duration-200"
                    disabled={loading}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={itemVariants}>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-green-200/50 hover:shadow-green-300/60 transition-all duration-300 group"
                >
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <span className="flex items-center gap-2">
                      Masuk
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </Button>
              </motion.div>

              {/* Register Link */}
              <motion.div variants={itemVariants} className="text-center pt-2">
                <p className="text-sm text-gray-500">
                  Belum punya akun?{' '}
                  <button
                    type="button"
                    onClick={() => setView('register')}
                    className="text-green-600 hover:text-green-700 font-semibold hover:underline underline-offset-2 transition-colors"
                  >
                    Daftar sekarang
                  </button>
                </p>
              </motion.div>
            </form>
          </CardContent>
        </Card>

        {/* Bottom decorative text */}
        <motion.p
          variants={itemVariants}
          className="text-center text-xs text-gray-400 mt-6"
        >
          Segarnya Hidup Sehat &mdash; FreshUp &copy; {new Date().getFullYear()}
        </motion.p>
      </motion.div>
    </div>
  );
}
