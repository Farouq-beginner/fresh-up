'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, Package, Clock, CheckCircle2, Truck, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/lib/store';
import { Order } from '@/lib/types';

const statusConfig: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  pending: {
    label: 'Menunggu Konfirmasi',
    color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    icon: <Clock className="h-4 w-4" />,
  },
  confirmed: {
    label: 'Dikonfirmasi',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    icon: <CheckCircle2 className="h-4 w-4" />,
  },
  shipped: {
    label: 'Dikirim',
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    icon: <Truck className="h-4 w-4" />,
  },
  delivered: {
    label: 'Terkirim',
    color: 'bg-green-100 text-green-700 border-green-200',
    icon: <CheckCircle2 className="h-4 w-4" />,
  },
};

export default function OrderHistory() {
  const { sessionId, setView, selectProduct } = useAppStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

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
        setLoading(false);
      }
    };

    if (sessionId) fetchOrders();
  }, [sessionId]);

  const handleBack = () => {
    selectProduct(null);
    setView('home');
  };

  return (
    <section className="py-20 sm:py-24 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Riwayat Pesanan</h1>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-6 animate-pulse">
                <div className="h-5 bg-gray-200 rounded w-1/4 mb-4" />
                <div className="h-4 bg-gray-100 rounded w-1/2 mb-2" />
                <div className="h-4 bg-gray-100 rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-4">
              <Package className="h-10 w-10 text-green-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Belum Ada Pesanan</h3>
            <p className="text-gray-500 mb-6">
              Anda belum memiliki riwayat pesanan. Mulai belanja sekarang!
            </p>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl"
              onClick={handleBack}
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              Mulai Belanja
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, idx) => {
              const status = statusConfig[order.status] || statusConfig.pending;
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className="border-0 shadow-md rounded-2xl overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-bold text-gray-900 font-mono text-sm">
                              #{order.id.slice(-8).toUpperCase()}
                            </h3>
                            <Badge className={`${status.color} text-xs font-medium`}>
                              {status.icon}
                              <span className="ml-1">{status.label}</span>
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-500">
                            {new Date(order.createdAt).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-bold text-green-700">
                            Rp {order.total.toLocaleString('id-ID')}
                          </span>
                          {order.shipping === 0 && (
                            <p className="text-xs text-green-600 font-medium">Gratis Ongkir</p>
                          )}
                        </div>
                      </div>

                      {/* Status Timeline */}
                      <div className="flex items-center gap-2 mb-4">
                        {['pending', 'confirmed', 'shipped', 'delivered'].map((s, i) => {
                          const currentIndex = ['pending', 'confirmed', 'shipped', 'delivered'].indexOf(order.status);
                          const isActive = i <= currentIndex;
                          return (
                            <div key={s} className="flex items-center gap-2 flex-1">
                              <div
                                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${
                                  isActive
                                    ? 'bg-green-600 text-white'
                                    : 'bg-gray-200 text-gray-400'
                                }`}
                              >
                                {i + 1}
                              </div>
                              {i < 3 && (
                                <div
                                  className={`flex-1 h-0.5 ${
                                    i < currentIndex ? 'bg-green-600' : 'bg-gray-200'
                                  }`}
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>

                      <Separator className="mb-4" />

                      {/* Order Items */}
                      <div className="space-y-3">
                        {order.items?.map((item) => (
                          <div key={item.id} className="flex items-center gap-3">
                            <div
                              className="w-10 h-14 rounded-lg overflow-hidden shrink-0 flex items-center justify-center"
                              style={{
                                background: `linear-gradient(135deg, ${
                                  (item as Record<string, unknown>).product
                                    ? ((item as Record<string, unknown>).product as Record<string, string>).colorFrom + '33'
                                    : '#ffffff'
                                }, ${
                                  (item as Record<string, unknown>).product
                                    ? ((item as Record<string, unknown>).product as Record<string, string>).colorTo + '44'
                                    : '#eeeeee'
                                })`,
                              }}
                            >
                              {(item as Record<string, unknown>).product ? (
                                <Image
                                  src={((item as Record<string, unknown>).product as Record<string, string>).image as string}
                                  alt={((item as Record<string, unknown>).product as Record<string, string>).name as string}
                                  width={20}
                                  height={34}
                                  className="object-contain"
                                />
                              ) : (
                                <Package className="h-4 w-4 text-gray-400" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">
                                {(item as Record<string, unknown>).product
                                  ? ((item as Record<string, unknown>).product as Record<string, string>).name
                                  : `Produk #${item.productId}`}
                              </p>
                              <p className="text-xs text-gray-500">x{item.quantity}</p>
                            </div>
                            <span className="text-sm font-medium">
                              Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
