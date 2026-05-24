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
import { Mail, Lock, User, Loader2, ArrowRight, Eye, EyeOff, ArrowLeft } from 'lucide-react';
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

export default function RegisterView() {
  const { setView, setAuth } = useAppStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validate = (): string | null => {
    if (!name.trim()) return 'Nama harus diisi';
    if (!email.trim()) return 'Email harus diisi';
    if (!password) return 'Password harus diisi';
    if (password.length < 6) return 'Password minimal 6 karakter';
    if (password !== confirmPassword) return 'Password dan konfirmasi tidak cocok';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      toast.error(validationError);
      return;
    }

    setLoading(true);

    try {
      // Register the user
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || 'Gagal membuat akun');
        return;
      }

      // Auto sign in after successful registration
      const result = await signIn('credentials', {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (result?.ok) {
        // Get user data reliably - try profile API first, then session, then form data
        let authName = name.trim(); // Always have the form name as ultimate fallback
        let authEmail = email.trim();
        let authRole = 'USER';

        try {
          const profileRes = await fetch('/api/user/profile');
          if (profileRes.ok) {
            const profileData = await profileRes.json();
            if (profileData.name) authName = profileData.name;
            if (profileData.email) authEmail = profileData.email;
            if (profileData.role) authRole = profileData.role;
          } else {
            // Profile API returned error - try session
            try {
              const session = await getSession();
              if (session?.user?.name) authName = session.user.name;
              if (session?.user?.email) authEmail = session.user.email;
              authRole = (session?.user as { role?: string })?.role || 'USER';
            } catch {
              // getSession failed too - use form data as fallback
            }
          }
        } catch {
          // Profile fetch failed - try session, then use form data
          try {
            const session = await getSession();
            if (session?.user?.name) authName = session.user.name;
            if (session?.user?.email) authEmail = session.user.email;
            authRole = (session?.user as { role?: string })?.role || 'USER';
          } catch {
            // Use form data as fallback (already set above)
          }
        }

        // Set auth state in Zustand for immediate UI update
        setAuth({ name: authName, email: authEmail, role: authRole });

        toast.success('Akun berhasil dibuat! 🎉');
        setView('home');
      } else {
        toast.success('Akun berhasil dibuat! Silakan masuk.');
        setView('login');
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
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-green-50" />

      {/* Back button */}
      <button
        onClick={() => setView('landing')}
        className="absolute top-6 left-6 z-20 flex items-center gap-2 text-gray-500 hover:text-orange-600 transition-colors font-medium text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali
      </button>

      {/* Decorative Floating Elements - CSS animations */}
      <div className="absolute top-16 right-16 w-80 h-80 bg-orange-200/30 rounded-full blur-3xl animate-blob-2" />
      <div className="absolute bottom-24 left-8 w-72 h-72 bg-green-200/30 rounded-full blur-3xl animate-blob-1" />
      <div className="absolute bottom-1/3 right-1/3 w-56 h-56 bg-emerald-200/20 rounded-full blur-2xl animate-blob-1" style={{ animationDelay: '3s', animationDuration: '11s' }} />

      {/* Small floating dots - CSS animations */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full animate-dot-float"
          style={{
            top: `${20 + i * 12}%`,
            right: `${8 + i * 14}%`,
            background: i % 2 === 0 ? 'rgba(251, 146, 60, 0.3)' : 'rgba(34, 197, 94, 0.3)',
            animationDelay: `${i * 0.3}s`,
            animationDuration: `${3.5 + i * 0.4}s`,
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
        <Card className="border-0 shadow-2xl shadow-orange-100/40 backdrop-blur-xl bg-white/80">
          <CardHeader className="text-center pb-2 pt-8 px-8">
            {/* Logo */}
            <motion.div variants={itemVariants} className="flex justify-center mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-green-400 rounded-2xl blur-lg opacity-30" />
                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-200/50">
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
                Buat akun baru dan mulai gaya hidup sehat
              </CardDescription>
            </motion.div>
          </CardHeader>

          <CardContent className="px-8 pb-8 pt-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Field */}
              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="name" className="text-sm font-semibold text-gray-700">
                  Nama Lengkap
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Masukkan nama lengkap"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 h-12 bg-gray-50/80 border-gray-200 focus:border-orange-400 focus:ring-orange-400/20 rounded-xl transition-all duration-200"
                    disabled={loading}
                    autoComplete="name"
                  />
                </div>
              </motion.div>

              {/* Email Field */}
              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="reg-email" className="text-sm font-semibold text-gray-700">
                  Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="reg-email"
                    type="email"
                    placeholder="nama@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12 bg-gray-50/80 border-gray-200 focus:border-orange-400 focus:ring-orange-400/20 rounded-xl transition-all duration-200"
                    disabled={loading}
                    autoComplete="email"
                  />
                </div>
              </motion.div>

              {/* Password Field */}
              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="reg-password" className="text-sm font-semibold text-gray-700">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Minimal 6 karakter"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-12 bg-gray-50/80 border-gray-200 focus:border-orange-400 focus:ring-orange-400/20 rounded-xl transition-all duration-200"
                    disabled={loading}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {password && password.length < 6 && (
                  <p className="text-xs text-amber-600 mt-1">Password minimal 6 karakter</p>
                )}
              </motion.div>

              {/* Confirm Password Field */}
              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="confirm-password" className="text-sm font-semibold text-gray-700">
                  Konfirmasi Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Ulangi password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pl-10 pr-10 h-12 bg-gray-50/80 border-gray-200 focus:border-orange-400 focus:ring-orange-400/20 rounded-xl transition-all duration-200"
                    disabled={loading}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {confirmPassword && password !== confirmPassword && (
                  <p className="text-xs text-red-500 mt-1">Password tidak cocok</p>
                )}
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={itemVariants} className="pt-1">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-xl shadow-lg shadow-orange-200/50 hover:shadow-orange-300/60 transition-all duration-300 group"
                >
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <span className="flex items-center gap-2">
                      Daftar
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </Button>
              </motion.div>

              {/* Login Link */}
              <motion.div variants={itemVariants} className="text-center pt-2">
                <p className="text-sm text-gray-500">
                  Sudah punya akun?{' '}
                  <button
                    type="button"
                    onClick={() => setView('login')}
                    className="text-orange-600 hover:text-orange-700 font-semibold hover:underline underline-offset-2 transition-colors"
                  >
                    Masuk sekarang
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
