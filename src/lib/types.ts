export interface Product {
  id: string;
  name: string;
  slug: string;
  flavor: string;
  description: string;
  price: number;
  volume: string;
  badge?: string;
  rating: number;
  image: string;
  colorFrom: string;
  colorTo: string;
}

export interface CartItemType {
  id: string;
  productId: string;
  quantity: number;
  product: Product;
  isFreeItem?: boolean;
}

export interface Order {
  id: string;
  sessionId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: string;
  total: number;
  shipping: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  product: Product;
}

export type AppView = 'landing' | 'login' | 'register' | 'admin' | 'home' | 'product' | 'checkout' | 'orders' | 'about' | 'profile';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Orange Fresh',
    slug: 'orange-fresh',
    flavor: 'Jeruk',
    description:
      'Nikmati kesegaran jeruk asli dalam setiap tegukan! Orange Fresh dibuat dari 100% sari buah jeruk pilihan, rendah gula, dan tanpa pengawet. Sumber vitamin C alami untuk menjaga daya tahan tubuh Anda sepanjang hari.',
    price: 15000,
    volume: '250ml',
    badge: 'Best Seller',
    rating: 4.8,
    image: '/products/orange-fresh.png',
    colorFrom: '#FF9A3C',
    colorTo: '#FFD93D',
  },
  {
    id: '2',
    name: 'Strawberry Blast',
    slug: 'strawberry-blast',
    flavor: 'Stroberi',
    description:
      'Ledakan rasa stroberi segar yang memanjakan lidah! Strawberry Blast menghadirkan 100% sari buah stroberi asli dengan kemanisan alami. Rendah gula dan kaya antioksidan, sempurna untuk gaya hidup sehat Anda.',
    price: 15000,
    volume: '250ml',
    badge: 'Popular',
    rating: 4.6,
    image: '/products/strawberry-blast.png',
    colorFrom: '#FF4D6D',
    colorTo: '#FF8FA3',
  },
  {
    id: '3',
    name: 'Mango Boost',
    slug: 'mango-boost',
    flavor: 'Mangga',
    description:
      'Dorongan energi tropis dari mangga pilihan! Mango Boost dibuat dari 100% sari buah mangga asli yang kaya akan vitamin A dan C. Rendah gula, tanpa pengawet, dan menyegarkan dalam setiap tegukan.',
    price: 15000,
    volume: '250ml',
    badge: 'New',
    rating: 4.7,
    image: '/products/mango-boost.png',
    colorFrom: '#F59E0B',
    colorTo: '#FCD34D',
  },
];
