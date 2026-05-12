'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useAppStore } from '@/lib/store';
import { toast } from 'sonner';

export default function CheckoutView() {
  const { cart, getCartTotal, clearCart, setView, selectProduct, sessionId } = useAppStore();
  const [loading, setLoading] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'cod',
  });

  const total = getCartTotal();
  const shipping = total >= 50000 ? 0 : 10000;
  const grandTotal = total + shipping;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      toast.error('Keranjang belanja kosong!');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          ...formData,
          items: cart.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price,
          })),
          total: grandTotal,
          shipping,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Checkout gagal');

      setOrderId(data.order.id);
      clearCart();
      setSuccessOpen(true);
      toast.success('Pesanan berhasil dibuat!');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  const handleSuccessClose = () => {
    setSuccessOpen(false);
    setView('orders');
  };

  const handleBack = () => {
    selectProduct(null);
    setView('home');
  };

  return (
    <section className="py-20 sm:py-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={handleBack}
            className="text-gray-600 hover:text-green-600 hover:bg-green-50 -ml-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali Belanja
          </Button>
        </motion.div>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Customer Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-2 space-y-6"
            >
              <Card className="border-0 shadow-md rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-lg text-green-700">Informasi Pelanggan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="customerName">Nama Lengkap *</Label>
                      <Input
                        id="customerName"
                        name="customerName"
                        placeholder="Nama lengkap Anda"
                        value={formData.customerName}
                        onChange={handleChange}
                        required
                        className="rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="customerPhone">No. Telepon *</Label>
                      <Input
                        id="customerPhone"
                        name="customerPhone"
                        placeholder="08xxxxxxxxxx"
                        value={formData.customerPhone}
                        onChange={handleChange}
                        required
                        className="rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="customerEmail">Email</Label>
                    <Input
                      id="customerEmail"
                      name="customerEmail"
                      type="email"
                      placeholder="email@contoh.com"
                      value={formData.customerEmail}
                      onChange={handleChange}
                      className="rounded-xl"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-lg text-green-700">Alamat Pengiriman</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="address">Alamat Lengkap *</Label>
                    <Input
                      id="address"
                      name="address"
                      placeholder="Jalan, No. Rumah, RT/RW"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="rounded-xl"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">Kota *</Label>
                      <Input
                        id="city"
                        name="city"
                        placeholder="Jakarta"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">Kode Pos *</Label>
                      <Input
                        id="postalCode"
                        name="postalCode"
                        placeholder="12345"
                        value={formData.postalCode}
                        onChange={handleChange}
                        required
                        className="rounded-xl"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-lg text-green-700">Metode Pembayaran</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={formData.paymentMethod}
                    onValueChange={(val) => setFormData({ ...formData, paymentMethod: val })}
                    className="space-y-3"
                  >
                    <div className="flex items-center space-x-3 border border-gray-200 rounded-xl p-4 hover:bg-green-50 transition-colors cursor-pointer">
                      <RadioGroupItem value="cod" id="cod" />
                      <Label htmlFor="cod" className="flex-1 cursor-pointer">
                        <div className="font-medium">COD (Bayar di Tempat)</div>
                        <div className="text-sm text-gray-500">Bayar saat pesanan tiba</div>
                      </Label>
                      <span className="text-2xl">🤝</span>
                    </div>
                    <div className="flex items-center space-x-3 border border-gray-200 rounded-xl p-4 hover:bg-green-50 transition-colors cursor-pointer">
                      <RadioGroupItem value="transfer" id="transfer" />
                      <Label htmlFor="transfer" className="flex-1 cursor-pointer">
                        <div className="font-medium">Transfer Bank</div>
                        <div className="text-sm text-gray-500">BCA, BNI, Mandiri, BRI</div>
                      </Label>
                      <span className="text-2xl">🏦</span>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            </motion.div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-0 shadow-md rounded-2xl sticky top-24">
                <CardHeader>
                  <CardTitle className="text-lg text-green-700">Ringkasan Pesanan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.productId} className="flex gap-3">
                      <div
                        className="w-12 h-16 rounded-lg overflow-hidden shrink-0 flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${item.product.colorFrom}33, ${item.product.colorTo}44)`,
                        }}
                      >
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          width={24}
                          height={40}
                          className="object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-gray-500">x{item.quantity}</p>
                      </div>
                      <span className="text-sm font-medium shrink-0">
                        Rp {(item.product.price * item.quantity).toLocaleString('id-ID')}
                      </span>
                    </div>
                  ))}

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Subtotal</span>
                      <span>Rp {total.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Ongkir</span>
                      <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                        {shipping === 0 ? 'GRATIS' : `Rp ${shipping.toLocaleString('id-ID')}`}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-green-700">
                        Rp {grandTotal.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold h-12 rounded-xl mt-4"
                    disabled={loading || cart.length === 0}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Memproses...
                      </>
                    ) : (
                      `Bayar Sekarang — Rp ${grandTotal.toLocaleString('id-ID')}`
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </form>
      </div>

      {/* Success Dialog */}
      <Dialog open={successOpen} onOpenChange={setSuccessOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <div className="flex flex-col items-center text-center py-4">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
              <DialogTitle className="text-2xl font-bold text-green-700 mb-2">
                Pesanan Berhasil!
              </DialogTitle>
              <DialogDescription className="text-gray-600 mb-4">
                Pesanan Anda telah berhasil dibuat. Kami akan segera memprosesnya.
              </DialogDescription>
              <div className="bg-green-50 rounded-xl px-6 py-3 mb-6">
                <p className="text-sm text-gray-500">ID Pesanan</p>
                <p className="text-lg font-bold text-green-700 font-mono">{orderId}</p>
              </div>
              <Button
                className="bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl px-8"
                onClick={handleSuccessClose}
              >
                Lihat Pesanan Saya
              </Button>
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </section>
  );
}
