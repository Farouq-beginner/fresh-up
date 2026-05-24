'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useAppStore } from '@/lib/store';
import { toast } from 'sonner';
import {
  LayoutDashboard,
  Tag,
  ShoppingBag,
  Package,
  Plus,
  Pencil,
  Trash2,
  X,
  Check,
  Loader2,
  ArrowLeft,
  BarChart3,
  Users,
  DollarSign,
  ToggleLeft,
  ToggleRight,
  ChevronDown,
  Sparkles,
  Menu,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface PromoItem {
  id: string;
  code: string;
  title: string;
  description: string;
  type: string; // percent, fixed, b2g1
  discount: number;
  minPurchase: number;
  maxUses: number;
  usedCount: number;
  isActive: boolean;
  terms: string; // JSON string
  emoji: string;
  gradient: string;
  startDate: string | null;
  endDate: string | null;
  createdAt: string;
}

interface OrderItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  isFreeItem?: boolean;
  product: {
    id: string;
    name: string;
    image: string;
    price: number;
  };
}

interface Order {
  id: string;
  sessionId: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  city: string;
  postalCode: string;
  total: number;
  shipping: number;
  promoCode: string | null;
  promoDiscount: number;
  status: string;
  paymentMethod: string;
  createdAt: string;
  items: OrderItem[];
}

interface ProductItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: string;
  flavor: string;
  color: string;
  colorFrom: string;
  colorTo: string;
  badge: string | null;
  stock: number;
  rating: number;
  reviews: number;
  volume: string;
  createdAt: string;
}

type TabKey = 'dashboard' | 'promos' | 'orders' | 'products';

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const formatRupiah = (n: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

const formatDateTime = (d: string) =>
  new Date(d).toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

const statusColorMap: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
  shipped: 'bg-purple-100 text-purple-800 border-purple-200',
  delivered: 'bg-green-100 text-green-800 border-green-200',
};

const statusLabelMap: Record<string, string> = {
  pending: 'Menunggu',
  confirmed: 'Dikonfirmasi',
  shipped: 'Dikirim',
  delivered: 'Selesai',
};

const typeLabelMap: Record<string, string> = {
  percent: 'Persentase',
  fixed: 'Nominal Tetap',
  b2g1: 'Beli 2 Gratis 1',
};

const GRADIENT_OPTIONS = [
  { value: 'from-green-500 to-emerald-600', label: 'Hijau Emerald' },
  { value: 'from-amber-400 via-orange-500 to-red-500', label: 'Oranye Merah' },
  { value: 'from-emerald-400 via-green-500 to-teal-600', label: 'Hijau Teal' },
  { value: 'from-pink-400 via-rose-500 to-red-500', label: 'Pink Merah' },
  { value: 'from-blue-400 via-cyan-500 to-teal-500', label: 'Biru Cyan' },
  { value: 'from-violet-400 via-purple-500 to-fuchsia-500', label: 'Ungu Fuchsia' },
];

const EMOJI_OPTIONS = ['🎉', '💰', '⏰', '🔥', '🎁', '✨', '🛒', '🍋', '🍊', '🥭', '🍓'];

/* ------------------------------------------------------------------ */
/*  Default promo form                                                 */
/* ------------------------------------------------------------------ */

const EMPTY_PROMO_FORM = {
  code: '',
  title: '',
  description: '',
  type: 'percent' as string,
  discount: 0,
  minPurchase: 0,
  maxUses: 0,
  terms: '',
  emoji: '🎉',
  gradient: 'from-green-500 to-emerald-600',
  startDate: '',
  endDate: '',
};

/* ------------------------------------------------------------------ */
/*  Default product form                                               */
/* ------------------------------------------------------------------ */

const EMPTY_PRODUCT_FORM = {
  name: '',
  slug: '',
  description: '',
  price: 15000,
  flavor: '',
  volume: '250ml',
  stock: 100,
  image: '/products/orange-fresh.png',
  color: '#FF8C00',
  colorFrom: '#FF9A3C',
  colorTo: '#FFD93D',
  badge: '',
};

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const tabContentVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.04, duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function AdminDashboard(): any {
  console.log("=== AdminDashboard rendering! ===");
  const setView = useAppStore((s) => s.setView);

  /* ---- mount status ---- */
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  /* ---- navigation ---- */
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* ---- data ---- */
  const [promos, setPromos] = useState<PromoItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);

  /* ---- loading ---- */
  const [loadingPromos, setLoadingPromos] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [loadingProducts, setLoadingProducts] = useState(false);

  /* ---- promo form ---- */
  const [promoFormOpen, setPromoFormOpen] = useState(false);
  const [editingPromo, setEditingPromo] = useState<PromoItem | null>(null);
  const [promoForm, setPromoForm] = useState(EMPTY_PROMO_FORM);
  const [savingPromo, setSavingPromo] = useState(false);

  /* ---- delete dialog ---- */
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingPromo, setDeletingPromo] = useState<PromoItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  /* ---- product form ---- */
  const [productFormOpen, setProductFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);
  const [savingProduct, setSavingProduct] = useState(false);

  /* ---- product delete dialog ---- */
  const [productDeleteDialogOpen, setProductDeleteDialogOpen] = useState(false);
  const [deletingProduct, setDeletingProduct] = useState<ProductItem | null>(null);
  const [deletingProductLoading, setDeletingProductLoading] = useState(false);

  /* ---- order status ---- */
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  /* ---- stats (computed) ---- */
  const totalProducts = products.length;
  const totalPromos = promos.length;
  const totalOrders = orders.length;
  const totalRevenue = orders.filter((o) => o.status === 'delivered').reduce((s, o) => s + o.total, 0);

  /* ---- Sidebar tabs definition ---- */
  const tabs: { key: TabKey; label: string; icon: React.ElementType }[] = [
    { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { key: 'promos', label: 'Kelola Promo', icon: Tag },
    { key: 'orders', label: 'Pesanan', icon: ShoppingBag },
    { key: 'products', label: 'Produk', icon: Package },
  ];

  /* ================================================================ */
  /*  Fetch helpers                                                    */
  /* ================================================================ */

  const fetchPromos = async () => {
    setLoadingPromos(true);
    try {
      const res = await fetch('/api/promos');
      if (!res.ok) throw new Error();
      const data = await res.json();
      setPromos(data);
    } catch {
      toast.error('Gagal memuat data promo');
    } finally {
      setLoadingPromos(false);
    }
  };

  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await fetch('/api/admin/orders');
      if (!res.ok) throw new Error();
      const data = await res.json();
      setOrders(data);
    } catch {
      toast.error('Gagal memuat data pesanan');
    } finally {
      setLoadingOrders(false);
    }
  };

  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error();
      const data = await res.json();
      setProducts(data);
    } catch {
      toast.error('Gagal memuat data produk');
    } finally {
      setLoadingProducts(false);
    }
  };

  /* ---- initial load + tab-driven fetch ---- */
  useEffect(() => {
    fetchPromos();
    fetchOrders();
    fetchProducts();
  }, []);

  /* ================================================================ */
  /*  Promo CRUD                                                       */
  /* ================================================================ */

  const openAddPromo = () => {
    setEditingPromo(null);
    setPromoForm(EMPTY_PROMO_FORM);
    setPromoFormOpen(true);
  };

  const openEditPromo = (promo: PromoItem) => {
    setEditingPromo(promo);
    let parsedTerms = '';
    try {
      const arr = JSON.parse(promo.terms);
      if (Array.isArray(arr)) parsedTerms = arr.join(', ');
    } catch {
      parsedTerms = promo.terms;
    }
    setPromoForm({
      code: promo.code,
      title: promo.title,
      description: promo.description,
      type: promo.type,
      discount: promo.discount,
      minPurchase: promo.minPurchase,
      maxUses: promo.maxUses,
      terms: parsedTerms,
      emoji: promo.emoji,
      gradient: promo.gradient,
      startDate: promo.startDate ? promo.startDate.slice(0, 10) : '',
      endDate: promo.endDate ? promo.endDate.slice(0, 10) : '',
    });
    setPromoFormOpen(true);
  };

  const handleSavePromo = async () => {
    if (!promoForm.code.trim() || !promoForm.title.trim() || !promoForm.type) {
      toast.error('Code, title, dan type wajib diisi');
      return;
    }

    setSavingPromo(true);
    try {
      const termsArray = promoForm.terms
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      const payload = {
        code: promoForm.code.trim().toUpperCase(),
        title: promoForm.title.trim(),
        description: promoForm.description.trim(),
        type: promoForm.type,
        discount: promoForm.discount,
        minPurchase: promoForm.minPurchase,
        maxUses: promoForm.maxUses,
        terms: JSON.stringify(termsArray),
        emoji: promoForm.emoji,
        gradient: promoForm.gradient,
        startDate: promoForm.startDate || null,
        endDate: promoForm.endDate || null,
      };

      if (editingPromo) {
        const res = await fetch(`/api/promos/${editingPromo.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || 'Gagal mengupdate promo');
        }
        toast.success('Promo berhasil diupdate! ✨');
      } else {
        const res = await fetch('/api/promos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...payload, isActive: true }),
        });
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || 'Gagal membuat promo');
        }
        toast.success('Promo baru berhasil dibuat! 🎉');
      }

      setPromoFormOpen(false);
      fetchPromos();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Terjadi kesalahan');
    } finally {
      setSavingPromo(false);
    }
  };

  const handleToggleActive = async (promo: PromoItem) => {
    try {
      const res = await fetch(`/api/promos/${promo.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !promo.isActive }),
      });
      if (!res.ok) throw new Error();
      toast.success(promo.isActive ? 'Promo dinonaktifkan' : 'Promo diaktifkan');
      fetchPromos();
    } catch {
      toast.error('Gagal mengubah status promo');
    }
  };

  const openDeleteDialog = (promo: PromoItem) => {
    setDeletingPromo(promo);
    setDeleteDialogOpen(true);
  };

  const handleDeletePromo = async () => {
    if (!deletingPromo) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/promos/${deletingPromo.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      toast.success('Promo berhasil dihapus');
      setDeleteDialogOpen(false);
      setDeletingPromo(null);
      fetchPromos();
    } catch {
      toast.error('Gagal menghapus promo');
    } finally {
      setDeleting(false);
    }
  };

  /* ================================================================ */
  /*  Product CRUD                                                     */
  /* ================================================================ */

  const applyPreset = (presetType: 'jeruk' | 'stroberi' | 'mangga') => {
    if (presetType === 'jeruk') {
      setProductForm({
        name: 'Orange Fresh',
        slug: 'orange-fresh',
        description: 'Nikmati kesegaran jeruk asli dalam setiap tegukan! Orange Fresh dibuat dari 100% sari buah jeruk pilihan, rendah gula, dan tanpa pengawet. Sumber vitamin C alami untuk menjaga daya tahan tubuh Anda sepanjang hari.',
        price: 15000,
        flavor: 'Jeruk',
        volume: '250ml',
        stock: 100,
        image: '/products/orange-fresh.png',
        color: '#FF8C00',
        colorFrom: '#FF9A3C',
        colorTo: '#FFD93D',
        badge: 'Best Seller',
      });
    } else if (presetType === 'stroberi') {
      setProductForm({
        name: 'Strawberry Blast',
        slug: 'strawberry-blast',
        description: 'Ledakan rasa stroberi segar yang memanjakan lidah! Strawberry Blast menghadirkan 100% sari buah stroberi asli dengan kemanisan alami. Rendah gula dan kaya antioksidan, sempurna untuk gaya hidup sehat Anda.',
        price: 15000,
        flavor: 'Stroberi',
        volume: '250ml',
        stock: 100,
        image: '/products/strawberry-blast.png',
        color: '#E91E63',
        colorFrom: '#FF4D6D',
        colorTo: '#FF8FA3',
        badge: 'Popular',
      });
    } else if (presetType === 'mangga') {
      setProductForm({
        name: 'Mango Boost',
        slug: 'mango-boost',
        description: 'Dorongan energi tropis dari mangga pilihan! Mango Boost dibuat dari 100% sari buah mangga asli yang kaya akan vitamin A dan C. Rendah gula, tanpa pengawet, dan menyegarkan dalam setiap tegukan.',
        price: 15000,
        flavor: 'Mangga',
        volume: '250ml',
        stock: 100,
        image: '/products/mango-boost.png',
        color: '#FFC107',
        colorFrom: '#F59E0B',
        colorTo: '#FCD34D',
        badge: 'New',
      });
    }
  };

  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm(EMPTY_PRODUCT_FORM);
    setProductFormOpen(true);
  };

  const openEditProduct = (product: ProductItem) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: product.price,
      flavor: product.flavor,
      volume: product.volume,
      stock: product.stock,
      image: product.image,
      color: product.color,
      colorFrom: product.colorFrom,
      colorTo: product.colorTo,
      badge: product.badge || '',
    });
    setProductFormOpen(true);
  };

  const handleSaveProduct = async () => {
    if (!productForm.name.trim() || !productForm.slug.trim() || !productForm.price || !productForm.flavor.trim()) {
      toast.error('Nama, Slug, Harga, dan Rasa wajib diisi');
      return;
    }

    setSavingProduct(true);
    try {
      const payload = {
        name: productForm.name.trim(),
        slug: productForm.slug.trim().toLowerCase(),
        description: productForm.description.trim(),
        price: Number(productForm.price),
        image: productForm.image,
        flavor: productForm.flavor.trim(),
        color: productForm.color,
        colorFrom: productForm.colorFrom,
        colorTo: productForm.colorTo,
        badge: productForm.badge.trim() || null,
        stock: Number(productForm.stock),
        volume: productForm.volume,
      };

      if (editingProduct) {
        const res = await fetch(`/api/products/${editingProduct.slug}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || 'Gagal mengupdate produk');
        }
        toast.success('Produk berhasil diupdate! ✨');
      } else {
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || 'Gagal membuat produk');
        }
        toast.success('Produk baru berhasil dibuat! 🍹');
      }

      setProductFormOpen(false);
      fetchProducts();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Terjadi kesalahan');
    } finally {
      setSavingProduct(false);
    }
  };

  const openDeleteProductDialog = (product: ProductItem) => {
    setDeletingProduct(product);
    setProductDeleteDialogOpen(true);
  };

  const handleDeleteProduct = async () => {
    if (!deletingProduct) return;
    setDeletingProductLoading(true);
    try {
      const res = await fetch(`/api/products/${deletingProduct.slug}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error();
      toast.success('Produk berhasil dihapus');
      setProductDeleteDialogOpen(false);
      setDeletingProduct(null);
      fetchProducts();
    } catch {
      toast.error('Gagal menghapus produk');
    } finally {
      setDeletingProductLoading(false);
    }
  };

  /* ================================================================ */
  /*  Order status update                                              */
  /* ================================================================ */

  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    setUpdatingOrderId(orderId);
    try {
      const res = await fetch(`/api/admin/orders`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, status: newStatus }),
      });
      if (!res.ok) throw new Error();
      toast.success('Status pesanan diperbarui');
      fetchOrders();
    } catch {
      toast.error('Gagal mengupdate status pesanan');
    } finally {
      setUpdatingOrderId(null);
    }
  };

  /* ================================================================ */
  /*  Render helpers                                                   */
  /* ================================================================ */

  /* ---- Stat Card ---- */
  const StatCard = ({
    title,
    value,
    icon: Icon,
    color,
    delay,
  }: {
    title: string;
    value: string | number;
    icon: React.ElementType;
    color: string;
    delay: number;
  }) => (
    <motion.div custom={delay} variants={cardVariants} initial="hidden" animate="visible">
      <Card className="relative overflow-hidden border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
        <div className={`absolute top-0 left-0 w-1 h-full ${color}`} />
        <CardContent className="p-5 flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center ${color.replace('bg-', 'bg-').replace(/bg-(.*)/, 'bg-$1/10')}`}
            style={{
              backgroundColor:
                color === 'bg-green-500'
                  ? 'rgba(34,197,94,0.1)'
                  : color === 'bg-orange-500'
                    ? 'rgba(249,115,22,0.1)'
                    : color === 'bg-blue-500'
                      ? 'rgba(59,130,246,0.1)'
                      : 'rgba(168,85,247,0.1)',
            }}
          >
            <Icon
              className={`h-6 w-6 ${
                color === 'bg-green-500'
                  ? 'text-green-600'
                  : color === 'bg-orange-500'
                    ? 'text-orange-600'
                    : color === 'bg-blue-500'
                      ? 'text-blue-600'
                      : 'text-purple-600'
              }`}
            />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  /* ---- Sidebar nav item ---- */
  const SidebarItem = ({
    tab,
    icon: Icon,
    label,
  }: {
    tab: TabKey;
    icon: React.ElementType;
    label: string;
  }) => {
    const active = activeTab === tab;
    return (
      <button
        onClick={() => {
          setActiveTab(tab);
          setSidebarOpen(false);
        }}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
          active
            ? 'bg-green-50 text-green-700 shadow-sm border border-green-200/60'
            : 'text-gray-600 hover:bg-gray-50 hover:text-green-600'
        }`}
      >
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center ${
            active ? 'bg-green-100' : 'bg-gray-100'
          }`}
        >
          <Icon className={`h-4 w-4 ${active ? 'text-green-700' : 'text-gray-500'}`} />
        </div>
        {label}
        {active && <div className="ml-auto w-2 h-2 rounded-full bg-green-500" />}
      </button>
    );
  };

  /* ================================================================ */
  /*  Dashboard Tab                                                    */
  /* ================================================================ */
  
  const getChartData = () => {
    const dailySales: Record<string, number> = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
      dailySales[dateStr] = 0;
    }
    
    orders.forEach((o) => {
      if (o.status === 'delivered') {
        const dateStr = new Date(o.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
        if (dailySales[dateStr] !== undefined) {
          dailySales[dateStr] += o.total;
        }
      }
    });

    return Object.entries(dailySales).map(([date, amount]) => ({
      date,
      amount,
    }));
  };

  const DashboardTab = () => {
    const chartData = getChartData();

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
          <p className="text-gray-500 text-sm mt-1">Ringkasan data toko FreshUp</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Produk" value={totalProducts} icon={Package} color="bg-green-500" delay={0} />
          <StatCard title="Total Promo" value={totalPromos} icon={Tag} color="bg-orange-500" delay={1} />
          <StatCard title="Total Pesanan" value={totalOrders} icon={ShoppingBag} color="bg-blue-500" delay={2} />
          <StatCard title="Pendapatan" value={formatRupiah(totalRevenue)} icon={DollarSign} color="bg-purple-500" delay={3} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sales Chart (2/3 width on desktop) */}
          <Card className="lg:col-span-2 border-0 shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-green-600" />
                Tren Penjualan (7 Hari Terakhir)
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="h-72 w-full">
                {isMounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <defs>
                        <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22c55e" stopOpacity={0.35}/>
                          <stop offset="95%" stopColor="#22c55e" stopOpacity={0.00}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `Rp ${val / 1000}k`} />
                      <Tooltip
                        formatter={(val: number) => [formatRupiah(val), 'Pendapatan']}
                        labelStyle={{ fontWeight: 'bold', color: '#1e293b' }}
                        contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Area type="monotone" dataKey="amount" stroke="#22c55e" strokeWidth={2.5} fillOpacity={1} fill="url(#salesGradient)" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full w-full flex items-center justify-center">
                    <Loader2 className="h-6 w-6 animate-spin text-green-500" />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders (1/3 width on desktop) */}
          <Card className="border-0 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-blue-600" />
                Pesanan Terbaru
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loadingOrders ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-green-500" />
                </div>
              ) : orders.length === 0 ? (
                <p className="text-gray-400 text-center py-8">Belum ada pesanan</p>
              ) : (
                <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1" style={{ scrollbarWidth: 'thin' }}>
                  {orders.slice(0, 5).map((order, i) => (
                    <motion.div
                      key={order.id}
                      custom={i}
                      variants={rowVariants}
                      initial="hidden"
                      animate="visible"
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-green-50/50 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-800 truncate">{order.customerName}</p>
                        <p className="text-[10px] text-gray-500">{formatDateTime(order.createdAt)}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-bold text-gray-700">{formatRupiah(order.total)}</span>
                        <Badge className={`${statusColorMap[order.status] || ''} text-[10px] scale-90 border px-1.5 py-0`}>
                          {statusLabelMap[order.status] || order.status}
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Active Promos Summary */}
        <Card className="border-0 shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-orange-500" />
            Promo Aktif
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loadingPromos ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-green-500" />
            </div>
          ) : promos.filter((p) => p.isActive).length === 0 ? (
            <p className="text-gray-400 text-center py-8">Tidak ada promo aktif</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {promos
                .filter((p) => p.isActive)
                .map((promo, i) => (
                  <motion.div
                    key={promo.id}
                    custom={i}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    className={`relative bg-gradient-to-br ${promo.gradient} rounded-xl p-4 text-white overflow-hidden`}
                  >
                    <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-white/10" />
                    <div className="relative">
                      <span className="text-2xl">{promo.emoji}</span>
                      <h4 className="font-bold mt-2 text-sm">{promo.title}</h4>
                      <p className="text-xs text-white/80 mt-1">{promo.code}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge className="bg-white/20 text-white border-white/30 text-xs">
                          {typeLabelMap[promo.type] || promo.type}
                        </Badge>
                        {promo.type === 'percent' && (
                          <span className="text-xs font-bold">{promo.discount}%</span>
                        )}
                        {promo.type === 'fixed' && (
                          <span className="text-xs font-bold">{formatRupiah(promo.discount)}</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};


  /* ================================================================ */
  /*  Kelola Promo Tab                                                 */
  /* ================================================================ */

  const PromosTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Kelola Promo</h2>
          <p className="text-gray-500 text-sm mt-1">Tambah, edit, dan kelola promo toko</p>
        </div>
        <Button
          onClick={openAddPromo}
          className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg shadow-green-200/50"
        >
          <Plus className="h-4 w-4 mr-2" />
          Tambah Promo
        </Button>
      </div>

      {loadingPromos ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-green-500" />
        </div>
      ) : promos.length === 0 ? (
        <Card className="border-0 shadow-md">
          <CardContent className="py-16 text-center">
            <Tag className="h-12 w-12 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 font-semibold">Belum ada promo</p>
            <p className="text-gray-400 text-sm mt-1">Klik &ldquo;Tambah Promo&rdquo; untuk membuat promo baru</p>
          </CardContent>
        </Card>
      ) : (
        /* Desktop: Table */
        <div className="hidden md:block">
          <Card className="border-0 shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Promo</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Kode</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tipe</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Diskon</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Min. Belanja</th>
                    <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Digunakan</th>
                    <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {promos.map((promo, i) => (
                    <motion.tr
                      key={promo.id}
                      custom={i}
                      variants={rowVariants}
                      initial="hidden"
                      animate="visible"
                      className="border-b border-gray-50 hover:bg-green-50/30 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{promo.emoji}</span>
                          <div>
                            <p className="font-semibold text-gray-800 text-sm">{promo.title}</p>
                            <p className="text-xs text-gray-400 truncate max-w-[200px]">{promo.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <code className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-md font-mono">{promo.code}</code>
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant="outline" className="text-xs">{typeLabelMap[promo.type] || promo.type}</Badge>
                      </td>
                      <td className="px-5 py-4 text-sm font-semibold text-gray-700">
                        {promo.type === 'percent' ? `${promo.discount}%` : promo.type === 'fixed' ? formatRupiah(promo.discount) : 'B2G1'}
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-600">
                        {promo.type === 'b2g1' ? `${promo.minPurchase} botol` : formatRupiah(promo.minPurchase)}
                      </td>
                      <td className="px-5 py-4 text-center text-sm text-gray-600">
                        {promo.usedCount}{promo.maxUses > 0 ? `/${promo.maxUses}` : ''}
                      </td>
                      <td className="px-5 py-4 text-center">
                        <button onClick={() => handleToggleActive(promo)} className="inline-flex items-center gap-1" title={promo.isActive ? 'Nonaktifkan' : 'Aktifkan'}>
                          {promo.isActive ? (
                            <ToggleRight className="h-6 w-6 text-green-500" />
                          ) : (
                            <ToggleLeft className="h-6 w-6 text-gray-400" />
                          )}
                        </button>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-blue-50" onClick={() => openEditPromo(promo)} title="Edit">
                            <Pencil className="h-3.5 w-3.5 text-blue-600" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-red-50" onClick={() => openDeleteDialog(promo)} title="Hapus">
                            <Trash2 className="h-3.5 w-3.5 text-red-500" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* Mobile: Card list */}
      {promos.length > 0 && (
        <div className="md:hidden space-y-3">
          {promos.map((promo, i) => (
            <motion.div
              key={promo.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
            >
              <Card className="border-0 shadow-md overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${promo.gradient} flex items-center justify-center text-xl shrink-0`}>
                      {promo.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-gray-800 text-sm truncate">{promo.title}</h4>
                        <button onClick={() => handleToggleActive(promo)}>
                          {promo.isActive ? (
                            <ToggleRight className="h-6 w-6 text-green-500" />
                          ) : (
                            <ToggleLeft className="h-6 w-6 text-gray-400" />
                          )}
                        </button>
                      </div>
                      <code className="text-xs font-mono bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded mt-1 inline-block">{promo.code}</code>
                      <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <Badge variant="outline" className="text-xs">{typeLabelMap[promo.type]}</Badge>
                        <span className="text-xs font-semibold text-gray-600">
                          {promo.type === 'percent' ? `${promo.discount}%` : promo.type === 'fixed' ? formatRupiah(promo.discount) : 'B2G1'}
                        </span>
                        <span className="text-xs text-gray-400">Min: {promo.type === 'b2g1' ? `${promo.minPurchase} botol` : formatRupiah(promo.minPurchase)}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <Button variant="outline" size="sm" className="h-7 text-xs flex-1" onClick={() => openEditPromo(promo)}>
                          <Pencil className="h-3 w-3 mr-1" /> Edit
                        </Button>
                        <Button variant="outline" size="sm" className="h-7 text-xs flex-1 text-red-600 hover:bg-red-50 border-red-200" onClick={() => openDeleteDialog(promo)}>
                          <Trash2 className="h-3 w-3 mr-1" /> Hapus
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );

  /* ================================================================ */
  /*  Pesanan Tab                                                      */
  /* ================================================================ */

  const OrdersTab = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Pesanan</h2>
        <p className="text-gray-500 text-sm mt-1">Kelola dan pantau status pesanan</p>
      </div>

      {loadingOrders ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-green-500" />
        </div>
      ) : orders.length === 0 ? (
        <Card className="border-0 shadow-md">
          <CardContent className="py-16 text-center">
            <ShoppingBag className="h-12 w-12 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 font-semibold">Belum ada pesanan</p>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Desktop: Table */}
          <div className="hidden lg:block">
            <Card className="border-0 shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Pelanggan</th>
                      <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tanggal</th>
                      <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Item</th>
                      <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Total</th>
                      <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ubah Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order, i) => (
                      <motion.tr
                        key={order.id}
                        custom={i}
                        variants={rowVariants}
                        initial="hidden"
                        animate="visible"
                        className="border-b border-gray-50 hover:bg-green-50/30 transition-colors"
                      >
                        <td className="px-5 py-4">
                          <p className="font-semibold text-gray-800 text-sm">{order.customerName}</p>
                          <p className="text-xs text-gray-400">{order.customerPhone}</p>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-600">{formatDateTime(order.createdAt)}</td>
                        <td className="px-5 py-4">
                          <p className="text-sm text-gray-700">
                            {order.items.length} item
                          </p>
                          <p className="text-xs text-gray-400 truncate max-w-[180px]">
                            {order.items.map((it) => it.product?.name || 'Produk').join(', ')}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <p className="font-bold text-gray-800 text-sm">{formatRupiah(order.total)}</p>
                          {order.promoDiscount > 0 && (
                            <p className="text-xs text-green-600">Promo: -{formatRupiah(order.promoDiscount)}</p>
                          )}
                        </td>
                        <td className="px-5 py-4 text-center">
                          <Badge className={`${statusColorMap[order.status] || ''} text-xs border`}>
                            {statusLabelMap[order.status] || order.status}
                          </Badge>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center justify-center">
                            {updatingOrderId === order.id ? (
                              <Loader2 className="h-4 w-4 animate-spin text-green-500" />
                            ) : (
                              <Select
                                value={order.status}
                                onValueChange={(val) => handleUpdateOrderStatus(order.id, val)}
                              >
                                <SelectTrigger className="w-36 h-8 text-xs">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="pending">Menunggu</SelectItem>
                                  <SelectItem value="confirmed">Dikonfirmasi</SelectItem>
                                  <SelectItem value="shipped">Dikirim</SelectItem>
                                  <SelectItem value="delivered">Selesai</SelectItem>
                                </SelectContent>
                              </Select>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Mobile / Tablet: Card list */}
          <div className="lg:hidden space-y-3">
            {orders.map((order, i) => (
              <motion.div
                key={order.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
              >
                <Card className="border-0 shadow-md">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-gray-800 text-sm">{order.customerName}</h4>
                        <p className="text-xs text-gray-400">{order.customerPhone}</p>
                      </div>
                      <Badge className={`${statusColorMap[order.status] || ''} text-xs border`}>
                        {statusLabelMap[order.status] || order.status}
                      </Badge>
                    </div>
                    <Separator />
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-gray-400">Tanggal</span>
                        <p className="font-medium text-gray-700">{formatDate(order.createdAt)}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Total</span>
                        <p className="font-bold text-gray-800">{formatRupiah(order.total)}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Item</span>
                        <p className="font-medium text-gray-700">{order.items.length} produk</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Pembayaran</span>
                        <p className="font-medium text-gray-700 capitalize">{order.paymentMethod}</p>
                      </div>
                    </div>
                    {order.promoCode && (
                      <div className="flex items-center gap-1 text-xs">
                        <Tag className="h-3 w-3 text-green-500" />
                        <span className="text-green-600 font-medium">{order.promoCode}</span>
                        {order.promoDiscount > 0 && (
                          <span className="text-green-500">(-{formatRupiah(order.promoDiscount)})</span>
                        )}
                      </div>
                    )}
                    <div className="flex items-center gap-2 pt-1">
                      <span className="text-xs text-gray-500">Ubah status:</span>
                      {updatingOrderId === order.id ? (
                        <Loader2 className="h-4 w-4 animate-spin text-green-500" />
                      ) : (
                        <Select value={order.status} onValueChange={(val) => handleUpdateOrderStatus(order.id, val)}>
                          <SelectTrigger className="w-32 h-7 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Menunggu</SelectItem>
                            <SelectItem value="confirmed">Dikonfirmasi</SelectItem>
                            <SelectItem value="shipped">Dikirim</SelectItem>
                            <SelectItem value="delivered">Selesai</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );

  /* ================================================================ */
  /*  Kelola Produk Tab (CRUD)                                         */
  /* ================================================================ */

  const ProductsTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Kelola Produk</h2>
          <p className="text-gray-500 text-sm mt-1">Tambah, edit, dan kelola katalog produk toko</p>
        </div>
        <Button
          onClick={openAddProduct}
          className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg shadow-green-200/50"
        >
          <Plus className="h-4 w-4 mr-2" />
          Tambah Produk
        </Button>
      </div>

      {loadingProducts ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-green-500" />
        </div>
      ) : products.length === 0 ? (
        <Card className="border-0 shadow-md">
          <CardContent className="py-16 text-center">
            <Package className="h-12 w-12 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 font-semibold">Belum ada produk</p>
            <p className="text-gray-400 text-sm mt-1">Klik &ldquo;Tambah Produk&rdquo; untuk membuat produk baru</p>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Desktop: Table */}
          <div className="hidden md:block">
            <Card className="border-0 shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Produk</th>
                      <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Slug</th>
                      <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Rasa</th>
                      <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Volume</th>
                      <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Harga</th>
                      <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Stok</th>
                      <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Rating</th>
                      <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product, i) => (
                      <motion.tr
                        key={product.id}
                        custom={i}
                        variants={rowVariants}
                        initial="hidden"
                        animate="visible"
                        className="border-b border-gray-50 hover:bg-green-50/30 transition-colors"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden shrink-0 border bg-white"
                              style={{
                                background: `linear-gradient(135deg, ${product.colorFrom}22, ${product.colorTo}33)`,
                              }}
                            >
                              <img
                                src={product.image}
                                alt={product.name}
                                className="h-8 w-8 object-contain drop-shadow"
                              />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-800 text-sm">{product.name}</p>
                              {product.badge && (
                                <Badge className="bg-green-55 text-green-700 border-green-200 text-[10px] scale-90 -ml-1">
                                  {product.badge}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-xs font-mono text-gray-600">{product.slug}</td>
                        <td className="px-5 py-4 text-sm text-gray-600">{product.flavor}</td>
                        <td className="px-5 py-4 text-sm text-gray-600">{product.volume}</td>
                        <td className="px-5 py-4 text-sm font-semibold text-green-700">
                          {formatRupiah(product.price)}
                        </td>
                        <td className="px-5 py-4 text-center text-sm text-gray-600">
                          <span className={product.stock < 10 ? 'text-red-500 font-bold' : ''}>
                            {product.stock}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-center text-sm text-gray-600">
                          ★ {product.rating} <span className="text-gray-400 text-xs">({product.reviews})</span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center justify-center gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-blue-50" onClick={() => openEditProduct(product)} title="Edit">
                              <Pencil className="h-3.5 w-3.5 text-blue-600" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-red-50" onClick={() => openDeleteProductDialog(product)} title="Hapus">
                              <Trash2 className="h-3.5 w-3.5 text-red-500" />
                            </Button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Mobile: Card list */}
          <div className="md:hidden space-y-3">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
              >
                <Card className="border-0 shadow-md">
                  <CardContent className="p-4 flex gap-3">
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0 border bg-white"
                      style={{
                        background: `linear-gradient(135deg, ${product.colorFrom}22, ${product.colorTo}33)`,
                      }}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-12 w-12 object-contain drop-shadow"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-bold text-gray-800 text-sm truncate">{product.name}</h4>
                          <p className="text-xs text-gray-400 mt-0.5">{product.flavor} &bull; {product.volume}</p>
                        </div>
                        <span className="text-sm font-bold text-green-700">{formatRupiah(product.price)}</span>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-gray-500">Stok: {product.stock}</span>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" className="h-7 text-xs px-2" onClick={() => openEditProduct(product)}>
                            <Pencil className="h-3 w-3 mr-1" /> Edit
                          </Button>
                          <Button variant="outline" size="sm" className="h-7 text-xs px-2 text-red-600 hover:bg-red-50 border-red-200" onClick={() => openDeleteProductDialog(product)}>
                            <Trash2 className="h-3 w-3 mr-1" /> Hapus
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );

  /* ================================================================ */
  /*  Main Render                                                      */
  /* ================================================================ */

  return (
    <div className="min-h-screen bg-gray-50/80">
      {/* Mobile header bar */}
      <div className="lg:hidden sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-4 h-14">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Menu className="h-5 w-5 text-gray-600" />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold tracking-tight">
              <span className="text-green-600">Fresh</span>
              <span className="text-orange-500">Up</span>
              <span className="text-gray-400 text-xs font-medium ml-2">Admin</span>
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setView('home')}
            className="text-xs text-gray-500 hover:text-green-600"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 bottom-0 w-[280px] bg-white z-50 shadow-2xl lg:hidden"
            >
              <div className="p-5">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-extrabold tracking-tight">
                      <span className="text-green-600">Fresh</span>
                      <span className="text-orange-500">Up</span>
                    </span>
                  </div>
                  <button onClick={() => setSidebarOpen(false)} className="p-1 rounded-lg hover:bg-gray-100">
                    <X className="h-5 w-5 text-gray-400" />
                  </button>
                </div>
                <nav className="space-y-1">
                  {tabs.map((t) => (
                    <SidebarItem key={t.key} tab={t.key} icon={t.icon} label={t.label} />
                  ))}
                </nav>
                <Separator className="my-4" />
                <Button
                  variant="outline"
                  className="w-full justify-start text-gray-600"
                  onClick={() => setView('home')}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Kembali ke Toko
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Layout: sidebar + content */}
      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-gray-100 min-h-screen sticky top-0 self-start">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-200/40">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-extrabold tracking-tight">
                <span className="text-green-600">Fresh</span>
                <span className="text-orange-500">Up</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 ml-11">Admin Panel</p>
          </div>

          <Separator className="mx-6" />

          <nav className="flex-1 p-4 space-y-1">
            {tabs.map((t) => (
              <SidebarItem key={t.key} tab={t.key} icon={t.icon} label={t.label} />
            ))}
          </nav>

          <div className="p-4 border-t border-gray-100">
            <Button
              variant="outline"
              className="w-full justify-start text-gray-600 hover:text-green-600 hover:border-green-200"
              onClick={() => setView('home')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke Toko
            </Button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-4 lg:p-8 max-w-full overflow-x-hidden">
          {/* Desktop top bar */}
          <div className="hidden lg:flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              {tabs.map((t) =>
                t.key === activeTab ? (
                  <div key={t.key} className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                      <t.icon className="h-5 w-5 text-green-700" />
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-gray-900">{t.label}</h1>
                      <p className="text-xs text-gray-400">Admin FreshUp</p>
                    </div>
                  </div>
                ) : null
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={tabContentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {activeTab === 'dashboard' && <DashboardTab />}
              {activeTab === 'promos' && <PromosTab />}
              {activeTab === 'orders' && <OrdersTab />}
              {activeTab === 'products' && <ProductsTab />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* ============================================================ */}
      {/*  Promo Form Dialog                                           */}
      {/* ============================================================ */}
      <Dialog open={promoFormOpen} onOpenChange={setPromoFormOpen}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {editingPromo ? (
                <>
                  <Pencil className="h-5 w-5 text-blue-500" />
                  Edit Promo
                </>
              ) : (
                <>
                  <Plus className="h-5 w-5 text-green-500" />
                  Tambah Promo Baru
                </>
              )}
            </DialogTitle>
            <DialogDescription>
              {editingPromo ? 'Ubah detail promo di bawah ini' : 'Isi form berikut untuk membuat promo baru'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-2">
            {/* Code & Title */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="promo-code" className="text-xs font-semibold text-gray-700">Kode Promo *</Label>
                <Input
                  id="promo-code"
                  placeholder="CONTOH20"
                  value={promoForm.code}
                  onChange={(e) => setPromoForm({ ...promoForm, code: e.target.value.toUpperCase() })}
                  className="h-9 text-sm font-mono"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="promo-title" className="text-xs font-semibold text-gray-700">Judul *</Label>
                <Input
                  id="promo-title"
                  placeholder="Diskon Akhir Tahun"
                  value={promoForm.title}
                  onChange={(e) => setPromoForm({ ...promoForm, title: e.target.value })}
                  className="h-9 text-sm"
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <Label htmlFor="promo-desc" className="text-xs font-semibold text-gray-700">Deskripsi</Label>
              <Textarea
                id="promo-desc"
                placeholder="Deskripsi promo..."
                value={promoForm.description}
                onChange={(e) => setPromoForm({ ...promoForm, description: e.target.value })}
                rows={2}
                className="text-sm resize-none"
              />
            </div>

            {/* Type & Discount */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-gray-700">Tipe Promo *</Label>
                <Select value={promoForm.type} onValueChange={(val) => setPromoForm({ ...promoForm, type: val })}>
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percent">Persentase (%)</SelectItem>
                    <SelectItem value="fixed">Nominal Tetap</SelectItem>
                    <SelectItem value="b2g1">Beli 2 Gratis 1</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {promoForm.type !== 'b2g1' && (
                <div className="space-y-1.5">
                  <Label htmlFor="promo-discount" className="text-xs font-semibold text-gray-700">
                    {promoForm.type === 'percent' ? 'Diskon (%)' : 'Diskon (Rp)'}
                  </Label>
                  <Input
                    id="promo-discount"
                    type="number"
                    min={0}
                    value={promoForm.discount}
                    onChange={(e) => setPromoForm({ ...promoForm, discount: Number(e.target.value) })}
                    className="h-9 text-sm"
                  />
                </div>
              )}
            </div>

            {/* Min Purchase & Max Uses */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="promo-min" className="text-xs font-semibold text-gray-700">
                  {promoForm.type === 'b2g1' ? 'Minimal Pembelian (Botol)' : 'Minimal Belanja (Rp)'}
                </Label>
                <Input
                  id="promo-min"
                  type="number"
                  min={0}
                  value={promoForm.minPurchase}
                  onChange={(e) => setPromoForm({ ...promoForm, minPurchase: Number(e.target.value) })}
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="promo-max" className="text-xs font-semibold text-gray-700">Maks. Penggunaan (0 = ∞)</Label>
                <Input
                  id="promo-max"
                  type="number"
                  min={0}
                  value={promoForm.maxUses}
                  onChange={(e) => setPromoForm({ ...promoForm, maxUses: Number(e.target.value) })}
                  className="h-9 text-sm"
                />
              </div>
            </div>

            {/* Emoji & Gradient */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-gray-700">Emoji</Label>
                <div className="flex flex-wrap gap-1.5">
                  {EMOJI_OPTIONS.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => setPromoForm({ ...promoForm, emoji: em })}
                      className={`w-9 h-9 rounded-lg text-lg flex items-center justify-center border transition-all ${
                        promoForm.emoji === em
                          ? 'border-green-400 bg-green-50 shadow-sm scale-110'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-gray-700">Gradient</Label>
                <div className="space-y-1.5">
                  {GRADIENT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setPromoForm({ ...promoForm, gradient: opt.value })}
                      className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg border text-left text-xs transition-all ${
                        promoForm.gradient === opt.value
                          ? 'border-green-400 bg-green-50 shadow-sm'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-md bg-gradient-to-br ${opt.value} shrink-0`} />
                      <span className="font-medium">{opt.label}</span>
                      {promoForm.gradient === opt.value && <Check className="h-3.5 w-3.5 text-green-600 ml-auto" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Terms */}
            <div className="space-y-1.5">
              <Label htmlFor="promo-terms" className="text-xs font-semibold text-gray-700">Syarat & Ketentuan (pisah koma)</Label>
              <Textarea
                id="promo-terms"
                placeholder="Berlaku untuk semua produk, Tidak dapat digabung, Berlaku hingga 31 Des"
                value={promoForm.terms}
                onChange={(e) => setPromoForm({ ...promoForm, terms: e.target.value })}
                rows={2}
                className="text-sm resize-none"
              />
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="promo-start" className="text-xs font-semibold text-gray-700">Tanggal Mulai</Label>
                <Input
                  id="promo-start"
                  type="date"
                  value={promoForm.startDate}
                  onChange={(e) => setPromoForm({ ...promoForm, startDate: e.target.value })}
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="promo-end" className="text-xs font-semibold text-gray-700">Tanggal Berakhir</Label>
                <Input
                  id="promo-end"
                  type="date"
                  value={promoForm.endDate}
                  onChange={(e) => setPromoForm({ ...promoForm, endDate: e.target.value })}
                  className="h-9 text-sm"
                />
              </div>
            </div>
          </div>

          <Separator className="my-2" />

          <div className="flex items-center justify-end gap-3">
            <Button variant="outline" onClick={() => setPromoFormOpen(false)} disabled={savingPromo}>
              Batal
            </Button>
            <Button
              onClick={handleSavePromo}
              disabled={savingPromo}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
            >
              {savingPromo ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Menyimpan...
                </>
              ) : editingPromo ? (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Simpan Perubahan
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Buat Promo
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ============================================================ */}
      {/*  Delete Confirmation Dialog                                  */}
      {/* ============================================================ */}
      {/* ============================================================ */}
      {/*  Delete Confirmation Dialog                                  */}
      {/* ============================================================ */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <Trash2 className="h-5 w-5" />
              Hapus Promo
            </DialogTitle>
            <DialogDescription>
              Apakah Anda yakin ingin menghapus promo &ldquo;{deletingPromo?.title}&rdquo;? Tindakan ini tidak dapat dibatalkan.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center justify-end gap-3 mt-4">
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)} disabled={deleting}>
              Batal
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeletePromo}
              disabled={deleting}
            >
              {deleting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Menghapus...
                </>
              ) : (
                <>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Hapus
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ============================================================ */}
      {/*  Product Form Dialog                                         */}
      {/* ============================================================ */}
      <Dialog open={productFormOpen} onOpenChange={setProductFormOpen}>
        <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {editingProduct ? (
                <>
                  <Pencil className="h-5 w-5 text-blue-500" />
                  Edit Produk
                </>
              ) : (
                <>
                  <Plus className="h-5 w-5 text-green-500" />
                  Tambah Produk Baru
                </>
              )}
            </DialogTitle>
            <DialogDescription>
              {editingProduct ? 'Ubah detail produk di bawah ini' : 'Isi form berikut atau pilih preset cepat untuk membuat produk baru'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-2">
            {/* Quick Presets */}
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-gray-700">Preset Cepat (Rasa FreshUp)</Label>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="bg-orange-50 hover:bg-orange-100 border-orange-200 text-orange-700 font-semibold text-xs"
                  onClick={() => applyPreset('jeruk')}
                >
                  🍊 Orange Fresh
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-700 font-semibold text-xs"
                  onClick={() => applyPreset('stroberi')}
                >
                  🍓 Strawberry Blast
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="bg-yellow-50 hover:bg-yellow-100 border-yellow-200 text-yellow-700 font-semibold text-xs"
                  onClick={() => applyPreset('mangga')}
                >
                  🥭 Mango Boost
                </Button>
              </div>
            </div>

            <Separator />

            {/* Name & Slug */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="prod-name" className="text-xs font-semibold text-gray-700">Nama Produk *</Label>
                <Input
                  id="prod-name"
                  placeholder="Orange Fresh"
                  value={productForm.name}
                  onChange={(e) => {
                    const name = e.target.value;
                    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
                    setProductForm({ ...productForm, name, slug });
                  }}
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prod-slug" className="text-xs font-semibold text-gray-700">Slug *</Label>
                <Input
                  id="prod-slug"
                  placeholder="orange-fresh"
                  value={productForm.slug}
                  onChange={(e) => setProductForm({ ...productForm, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, '') })}
                  className="h-9 text-sm font-mono"
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <Label htmlFor="prod-desc" className="text-xs font-semibold text-gray-700">Deskripsi</Label>
              <Textarea
                id="prod-desc"
                placeholder="Deskripsi produk..."
                value={productForm.description}
                onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                rows={2}
                className="text-sm resize-none"
              />
            </div>

            {/* Price, Stock, Volume */}
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="prod-price" className="text-xs font-semibold text-gray-700">Harga (Rp) *</Label>
                <Input
                  id="prod-price"
                  type="number"
                  min={0}
                  value={productForm.price}
                  onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prod-stock" className="text-xs font-semibold text-gray-700">Stok *</Label>
                <Input
                  id="prod-stock"
                  type="number"
                  min={0}
                  value={productForm.stock}
                  onChange={(e) => setProductForm({ ...productForm, stock: Number(e.target.value) })}
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prod-volume" className="text-xs font-semibold text-gray-700">Volume *</Label>
                <Select value={productForm.volume} onValueChange={(val) => setProductForm({ ...productForm, volume: val })}>
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="250ml">250ml</SelectItem>
                    <SelectItem value="330ml">330ml</SelectItem>
                    <SelectItem value="500ml">500ml</SelectItem>
                    <SelectItem value="1L">1L</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Flavor, Image, Badge */}
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="prod-flavor" className="text-xs font-semibold text-gray-700">Rasa *</Label>
                <Input
                  id="prod-flavor"
                  placeholder="Jeruk"
                  value={productForm.flavor}
                  onChange={(e) => setProductForm({ ...productForm, flavor: e.target.value })}
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prod-image" className="text-xs font-semibold text-gray-700">Path Gambar *</Label>
                <Input
                  id="prod-image"
                  placeholder="/products/orange-fresh.png"
                  value={productForm.image}
                  onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                  className="h-9 text-sm font-mono"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prod-badge" className="text-xs font-semibold text-gray-700">Badge</Label>
                <Input
                  id="prod-badge"
                  placeholder="Best Seller"
                  value={productForm.badge}
                  onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                  className="h-9 text-sm"
                />
              </div>
            </div>

            {/* Colors */}
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-gray-700">Tema Warna Tampilan</Label>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="prod-color" className="text-[10px] text-gray-500 font-medium">Warna Utama</Label>
                  <div className="flex gap-1.5 items-center">
                    <Input
                      id="prod-color"
                      type="color"
                      value={productForm.color}
                      onChange={(e) => setProductForm({ ...productForm, color: e.target.value })}
                      className="w-9 h-8 p-1 cursor-pointer shrink-0 border"
                    />
                    <Input
                      type="text"
                      value={productForm.color}
                      onChange={(e) => setProductForm({ ...productForm, color: e.target.value })}
                      className="h-8 text-xs font-mono px-1.5"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="prod-colorFrom" className="text-[10px] text-gray-500 font-medium">Gradasi Dari</Label>
                  <div className="flex gap-1.5 items-center">
                    <Input
                      id="prod-colorFrom"
                      type="color"
                      value={productForm.colorFrom}
                      onChange={(e) => setProductForm({ ...productForm, colorFrom: e.target.value })}
                      className="w-9 h-8 p-1 cursor-pointer shrink-0 border"
                    />
                    <Input
                      type="text"
                      value={productForm.colorFrom}
                      onChange={(e) => setProductForm({ ...productForm, colorFrom: e.target.value })}
                      className="h-8 text-xs font-mono px-1.5"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="prod-colorTo" className="text-[10px] text-gray-500 font-medium">Gradasi Ke</Label>
                  <div className="flex gap-1.5 items-center">
                    <Input
                      id="prod-colorTo"
                      type="color"
                      value={productForm.colorTo}
                      onChange={(e) => setProductForm({ ...productForm, colorTo: e.target.value })}
                      className="w-9 h-8 p-1 cursor-pointer shrink-0 border"
                    />
                    <Input
                      type="text"
                      value={productForm.colorTo}
                      onChange={(e) => setProductForm({ ...productForm, colorTo: e.target.value })}
                      className="h-8 text-xs font-mono px-1.5"
                    />
                  </div>
                </div>
              </div>
              <div className="p-3 rounded-lg border bg-gray-50 flex items-center justify-between mt-2">
                <span className="text-[11px] text-gray-500">Live Preview Gradasi:</span>
                <div
                  className="px-3 py-1 rounded text-white font-bold text-xs shadow-sm"
                  style={{
                    background: `linear-gradient(135deg, ${productForm.colorFrom}, ${productForm.colorTo})`,
                    boxShadow: `0 2px 6px 0 ${productForm.color}44`,
                  }}
                >
                  {productForm.name || 'Preview'}
                </div>
              </div>
            </div>
          </div>

          <Separator className="my-2" />

          <div className="flex items-center justify-end gap-3">
            <Button variant="outline" onClick={() => setProductFormOpen(false)} disabled={savingProduct}>
              Batal
            </Button>
            <Button
              onClick={handleSaveProduct}
              disabled={savingProduct}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
            >
              {savingProduct ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Menyimpan...
                </>
              ) : editingProduct ? (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Simpan Perubahan
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Tambah Produk
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ============================================================ */}
      {/*  Product Delete Confirmation Dialog                           */}
      {/* ============================================================ */}
      <Dialog open={productDeleteDialogOpen} onOpenChange={setProductDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <Trash2 className="h-5 w-5" />
              Hapus Produk
            </DialogTitle>
            <DialogDescription>
              Apakah Anda yakin ingin menghapus produk &ldquo;{deletingProduct?.name}&rdquo;? Tindakan ini akan menghapus produk secara permanen dari database.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center justify-end gap-3 mt-4">
            <Button variant="outline" onClick={() => setProductDeleteDialogOpen(false)} disabled={deletingProductLoading}>
              Batal
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteProduct}
              disabled={deletingProductLoading}
            >
              {deletingProductLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Menghapus...
                </>
              ) : (
                <>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Hapus
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

