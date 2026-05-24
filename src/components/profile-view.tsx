'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { signOut, useSession } from 'next-auth/react';
import Image from 'next/image';
import {
  ArrowLeft,
  User,
  Mail,
  Shield,
  ShoppingBag,
  Clock,
  LogOut,
  Edit3,
  Save,
  X,
  Package,
  CheckCircle2,
  Truck,
  Calendar,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/lib/store';
import { toast } from 'sonner';

const statusConfig: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  pending: {
    label: 'Menunggu',
    color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    icon: <Clock className="h-3 w-3" />,
  },
  confirmed: {
    label: 'Dikonfirmasi',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    icon: <CheckCircle2 className="h-3 w-3" />,
  },
  shipped: {
    label: 'Dikirim',
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    icon: <Truck className="h-3 w-3" />,
  },
  delivered: {
    label: 'Terkirim',
    color: 'bg-green-100 text-green-700 border-green-200',
    icon: <CheckCircle2 className="h-3 w-3" />,
  },
};

interface OrderData {
  id: string;
  total: number;
  status: string;
  createdAt: string;
  items: { id: string; productId: string; quantity: number; price: number }[];
}

interface UserProfile {
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export default function ProfileView() {
  const { setView, selectProduct, isAuthenticated, userName, userEmail, userRole, setAuth, clearAuth, sessionId } = useAppStore();
  const { update } = useSession();
  const isAdmin = userRole === 'ADMIN';

  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(userName || '');
  const [saving, setSaving] = useState(false);
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const profileFetchedRef = useRef(false);

  // Fetch full user profile from API on mount
  useEffect(() => {
    if (!isAuthenticated || profileFetchedRef.current) return;
    profileFetchedRef.current = true;

    setProfileLoading(true);
    fetch('/api/user/profile')
      .then((res) => {
        if (res.ok) return res.json();
        return null;
      })
      .then((data) => {
        if (data) {
          const profile: UserProfile = {
            name: data.name || '',
            email: data.email || '',
            role: data.role || 'USER',
            createdAt: data.createdAt || new Date().toISOString(),
          };
          setUserProfile(profile);

          // Always update the store with the latest data from the server
          if (profile.name || profile.email) {
            setAuth({ name: profile.name, email: profile.email, role: profile.role });
          }
          // Also update the edit form
          if (profile.name) {
            setEditName(profile.name);
          }
        }
      })
      .catch(() => {
        // Profile fetch failed - use store data
        profileFetchedRef.current = false;
      })
      .finally(() => {
        setProfileLoading(false);
      });
  }, [isAuthenticated, setAuth]);

  // Update editName when userName changes from the store
  useEffect(() => {
    if (!editing && userName) {
      setEditName(userName);
    }
  }, [userName, editing]);

  // Fetch user orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch(`/api/orders?sessionId=${sessionId}`);
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      } finally {
        setOrdersLoading(false);
      }
    };
    fetchOrders();
  }, [sessionId]);

  const handleBack = () => {
    if (isAdmin) {
      setView('admin');
    } else {
      selectProduct(null);
      setView('home');
    }
  };

  const handleSaveProfile = async () => {
    if (!editName.trim()) {
      toast.error('Nama tidak boleh kosong');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: editName.trim() }),
      });

      if (res.ok) {
        const data = await res.json();

        // Update Zustand store immediately for UI update
        setAuth({ name: editName.trim(), email: userEmail, role: userRole });

        // Update local profile data
        setUserProfile((prev) => prev ? { ...prev, name: editName.trim() } : null);

        // Update NextAuth session so the JWT token gets the new name
        // This ensures future API calls and session checks have the updated name
        await update({ name: editName.trim() });

        toast.success('Profil berhasil diperbarui!');
        setEditing(false);
      } else {
        const data = await res.json().catch(() => ({ error: 'Gagal memperbarui profil' }));

        if (res.status === 401) {
          // Session might be stale - try to refresh and retry once
          try {
            await update({});
            // Retry the save after session refresh
            const retryRes = await fetch('/api/user/profile', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name: editName.trim() }),
            });

            if (retryRes.ok) {
              setAuth({ name: editName.trim(), email: userEmail, role: userRole });
              setUserProfile((prev) => prev ? { ...prev, name: editName.trim() } : null);
              await update({ name: editName.trim() });
              toast.success('Profil berhasil diperbarui!');
              setEditing(false);
              return;
            }
          } catch {
            // Retry failed
          }

          // If retry also failed, still update the client-side store
          // The name change will be synced to the server on next successful session
          setAuth({ name: editName.trim(), email: userEmail, role: userRole });
          setUserProfile((prev) => prev ? { ...prev, name: editName.trim() } : null);
          toast.error('Sesi kadaluarsa. Nama disimpan lokal, silakan masuk kembali untuk menyimpan ke server.');
          setEditing(false);
        } else {
          toast.error(data.error || 'Gagal memperbarui profil');
        }
      }
    } catch {
      toast.error('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await signOut({ redirect: false });
    clearAuth();
    setView('landing');
  };

  // Derived display values - prefer server data, fallback to store data
  const displayName = userProfile?.name || userName || userEmail || 'User';
  const displayEmail = userProfile?.email || userEmail || '-';
  const displayInitial = displayName !== 'User' ? displayName.charAt(0).toUpperCase() : 'U';
  const displayJoinDate = userProfile?.createdAt
    ? new Date(userProfile.createdAt).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });

  // Stats
  const totalOrders = orders.length;
  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);
  const deliveredOrders = orders.filter((o) => o.status === 'delivered').length;

  return (
    <section className="py-20 sm:py-24 bg-gradient-to-b from-green-50/50 via-white to-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Button
            variant="ghost"
            onClick={handleBack}
            className="text-gray-600 hover:text-green-600 hover:bg-green-50 -ml-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {isAdmin ? 'Kembali ke Admin' : 'Kembali Belanja'}
          </Button>
        </motion.div>

        {/* Profile Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-0 shadow-xl shadow-green-100/30 rounded-2xl overflow-hidden">
            {/* Banner */}
            <div className="h-32 sm:h-40 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 relative overflow-hidden">
              {/* Decorative circles */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/10 rounded-full" />
              <div className="absolute top-4 right-20 w-16 h-16 bg-white/5 rounded-full" />
            </div>

            <CardContent className="relative px-6 sm:px-8 pb-6 pt-0">
              {/* Avatar */}
              <div className="-mt-14 sm:-mt-16 mb-4 flex items-end gap-4">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white shadow-lg border-4 border-white flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                    <span className="text-3xl sm:text-4xl font-bold text-green-600">
                      {displayInitial}
                    </span>
                  </div>
                </div>
                <div className="flex-1 pb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                      {profileLoading ? (
                        <span className="inline-block w-24 h-7 bg-gray-200 rounded-lg animate-pulse" />
                      ) : (
                        displayName
                      )}
                    </h1>
                    {isAdmin && (
                      <Badge className="bg-orange-100 text-orange-700 border-orange-200 text-xs font-semibold">
                        <Shield className="h-3 w-3 mr-1" />
                        Admin
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {profileLoading ? (
                      <span className="inline-block w-32 h-4 bg-gray-100 rounded animate-pulse" />
                    ) : (
                      displayEmail
                    )}
                  </p>
                </div>
              </div>

              {/* Edit Profile */}
              {editing ? (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mb-4"
                >
                  <div className="bg-green-50/50 rounded-xl p-4 space-y-3 border border-green-100">
                    <div className="space-y-1.5">
                      <Label htmlFor="edit-name" className="text-sm font-semibold text-gray-700">
                        Nama Lengkap
                      </Label>
                      <Input
                        id="edit-name"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="h-11 bg-white border-green-200 focus:border-green-400 focus:ring-green-400/20 rounded-xl"
                        disabled={saving}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !saving) {
                            handleSaveProfile();
                          }
                        }}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleSaveProfile}
                        disabled={saving}
                        className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl h-10"
                      >
                        {saving ? (
                          <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
                        ) : (
                          <Save className="h-4 w-4 mr-1.5" />
                        )}
                        {saving ? 'Menyimpan...' : 'Simpan'}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => { setEditing(false); setEditName(userName || ''); }}
                        className="rounded-xl h-10 border-gray-200"
                        disabled={saving}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="flex gap-2 mb-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => { setEditing(true); setEditName(userName || ''); }}
                    className="text-green-600 border-green-200 hover:bg-green-50 font-semibold rounded-xl"
                    disabled={profileLoading}
                  >
                    <Edit3 className="h-3.5 w-3.5 mr-1.5" />
                    Edit Profil
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="text-red-600 border-red-200 hover:bg-red-50 font-semibold rounded-xl"
                  >
                    <LogOut className="h-3.5 w-3.5 mr-1.5" />
                    Keluar
                  </Button>
                </div>
              )}

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-green-50/70 rounded-xl p-3 text-center border border-green-100/50">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <ShoppingBag className="h-3.5 w-3.5 text-green-600" />
                    <span className="text-xs text-green-600 font-medium">Pesanan</span>
                  </div>
                  <p className="text-lg font-bold text-green-700">{totalOrders}</p>
                </div>
                <div className="bg-orange-50/70 rounded-xl p-3 text-center border border-orange-100/50">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Package className="h-3.5 w-3.5 text-orange-600" />
                    <span className="text-xs text-orange-600 font-medium">Selesai</span>
                  </div>
                  <p className="text-lg font-bold text-orange-700">{deliveredOrders}</p>
                </div>
                <div className="bg-emerald-50/70 rounded-xl p-3 text-center border border-emerald-100/50">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <span className="text-xs text-emerald-600 font-medium">Total Belanja</span>
                  </div>
                  <p className="text-sm font-bold text-emerald-700">
                    {totalSpent > 0 ? `Rp ${(totalSpent / 1000).toFixed(0)}k` : 'Rp 0'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Account Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6"
        >
          <Card className="border-0 shadow-md rounded-2xl">
            <CardContent className="p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Informasi Akun</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center border border-green-100">
                    <User className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 font-medium">Nama</p>
                    {profileLoading ? (
                      <div className="h-4 w-24 bg-gray-100 rounded animate-pulse" />
                    ) : (
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {displayName !== 'User' ? displayName : '-'}
                      </p>
                    )}
                  </div>
                </div>
                <Separator />
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100">
                    <Mail className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 font-medium">Email</p>
                    {profileLoading ? (
                      <div className="h-4 w-32 bg-gray-100 rounded animate-pulse" />
                    ) : (
                      <p className="text-sm font-semibold text-gray-900 truncate">{displayEmail}</p>
                    )}
                  </div>
                </div>
                <Separator />
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${isAdmin ? 'bg-orange-50 border-orange-100' : 'bg-gray-50 border-gray-100'} flex items-center justify-center border`}>
                    <Shield className={`h-4 w-4 ${isAdmin ? 'text-orange-600' : 'text-gray-500'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 font-medium">Peran</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {isAdmin ? 'Admin' : 'Pembeli'}
                    </p>
                  </div>
                  {isAdmin && (
                    <Badge className="bg-orange-100 text-orange-700 border-orange-200 text-xs">
                      Akses Penuh
                    </Badge>
                  )}
                </div>
                <Separator />
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center border border-purple-100">
                    <Calendar className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 font-medium">Bergabung</p>
                    {profileLoading ? (
                      <div className="h-4 w-28 bg-gray-100 rounded animate-pulse" />
                    ) : (
                      <p className="text-sm font-semibold text-gray-900">{displayJoinDate}</p>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6"
        >
          <Card className="border-0 shadow-md rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Pesanan Terbaru</h2>
                {orders.length > 3 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setView('orders')}
                    className="text-green-600 hover:text-green-700 hover:bg-green-50 font-semibold text-xs"
                  >
                    Lihat Semua
                  </Button>
                )}
              </div>

              {ordersLoading ? (
                <div className="space-y-3">
                  {[1, 2].map((i) => (
                    <div key={i} className="animate-pulse flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <div className="w-10 h-10 bg-gray-200 rounded-lg" />
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-24 mb-2" />
                        <div className="h-3 bg-gray-100 rounded w-16" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : orders.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Package className="h-7 w-7 text-green-300" />
                  </div>
                  <p className="text-sm text-gray-500">Belum ada pesanan</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {orders.slice(0, 3).map((order) => {
                    const status = statusConfig[order.status] || statusConfig.pending;
                    return (
                      <div
                        key={order.id}
                        className="flex items-center gap-3 p-3 bg-gray-50/70 rounded-xl hover:bg-gray-100/70 transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white border border-gray-100 flex items-center justify-center">
                          <Package className="h-4 w-4 text-gray-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-gray-900 font-mono">
                              #{order.id.slice(-6).toUpperCase()}
                            </span>
                            <Badge className={`${status.color} text-[10px] px-1.5 py-0`}>
                              {status.icon}
                              <span className="ml-0.5">{status.label}</span>
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-500">
                            {order.items?.length || 0} item &middot;{' '}
                            {new Date(order.createdAt).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                            })}
                          </p>
                        </div>
                        <span className="text-sm font-bold text-green-700">
                          Rp {order.total.toLocaleString('id-ID')}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Admin Quick Access */}
        {isAdmin && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6"
          >
            <Card className="border-0 shadow-md rounded-2xl border-l-4 border-l-orange-400">
              <CardContent className="p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-2">Akses Admin</h2>
                <p className="text-sm text-gray-500 mb-4">Anda memiliki akses untuk mengelola promo dan produk.</p>
                <Button
                  onClick={() => setView('admin')}
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold rounded-xl"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Buka Dashboard Admin
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 mb-8 text-center"
        >
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="text-red-500 hover:text-red-600 hover:bg-red-50 font-semibold"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Keluar dari Akun
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
