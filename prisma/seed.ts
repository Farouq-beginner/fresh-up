// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
    // Users
    const admin = await prisma.user.create({
        data: {
            id: "cmpff4cnd0000ne4fjxtj17wh",
            name: "Admin FreshUp",
            email: "admin@freshup.id",
            password: "$2b$12$X0jypphVa5Vr6nmVO6LkOOstcR6rXoxAngS62XcaIhVyJjUZPai/K",
            role: "ADMIN",
        },
    });

    const buyer = await prisma.user.create({
        data: {
            id: "cmpff4cwd0001ne4fy5fizujx",
            name: "Pembeli FreshUp",
            email: "user@freshup.id",
            password: "$2b$12$v1XpZ.SlXNg/eOSvbn5wb.JD3TWweXYRRgjKqwmfNQidfbjGLbQqa",
            role: "USER",
        },
    });

    await prisma.user.create({
        data: {
            id: "cmpgkop1v0003rhiuxglsmcct",
            name: "Bagas Abhisyeka Ramadani",
            email: "bagasabhisyekaramadani@gmail.com",
            password: "$2b$12$c96QGubUd/kP2VclGKlbUuWk6mlN1nIN9oOkIOf9boaxRAlMu3os2",
            role: "USER",
        },
    });

    // Products
    await prisma.product.createMany({
        data: [
            {
                id: "1",
                name: "Orange Fresh",
                slug: "orange-fresh",
                description: "Nikmati kesegaran jeruk asli dalam setiap tegukan! Orange Fresh dibuat dari 100% sari buah jeruk pilihan, rendah gula, dan tanpa pengawet.",
                price: 15000,
                image: "/products/orange-fresh.png",
                flavor: "Jeruk",
                color: "#FF8C00",
                colorFrom: "#FF9A3C",
                colorTo: "#FFD93D",
                badge: "Best Seller",
                stock: 100,
                rating: 4.8,
                reviews: 328,
                volume: "250ml",
            },
            {
                id: "2",
                name: "Strawberry Blast",
                slug: "strawberry-blast",
                description: "Ledakan rasa stroberi segar yang memanjakan lidah! Strawberry Blast menghadirkan 100% sari buah stroberi asli dengan kemanisan alami.",
                price: 15000,
                image: "/products/strawberry-blast.png",
                flavor: "Stroberi",
                color: "#E91E63",
                colorFrom: "#FF4D6D",
                colorTo: "#FF8FA3",
                badge: "Popular",
                stock: 100,
                rating: 4.6,
                reviews: 256,
                volume: "250ml",
            },
            {
                id: "3",
                name: "Mango Boost",
                slug: "mango-boost",
                description: "Dorongan energi tropis dari mangga pilihan! Mango Boost dibuat dari 100% sari buah mangga asli yang kaya akan vitamin A dan C.",
                price: 15000,
                image: "/products/mango-boost.png",
                flavor: "Mangga",
                color: "#FFC107",
                colorFrom: "#F59E0B",
                colorTo: "#FCD34D",
                badge: "New",
                stock: 100,
                rating: 4.7,
                reviews: 142,
                volume: "250ml",
            },
        ],
    });

    // Promos
    await prisma.promo.createMany({
        data: [
            {
                id: "cmpff4cwk0002ne4foisj7654",
                code: "FRESHUP-B2G1",
                title: "Beli 2 Gratis 1",
                description: "Beli 2 botol FreshUp gratis 1 botol pilihan Anda",
                type: "b2g1",
                minPurchase: 2,
                terms: '["Minimal pembelian 2 botol","Berlaku untuk semua varian","Tidak dapat digabung dengan promo lain"]',
                emoji: "🍀",
                gradient: "from-orange-500 via-amber-500 to-yellow-500",
            },
            {
                id: "cmpff4dao0003ne4fml2rhlmd",
                code: "FRESHUP-HEMAT20",
                title: "Diskon 20% Paket Hemat",
                description: "Beli paket 6 botol dan hemat 20%",
                type: "percent",
                discount: 20,
                minPurchase: 6,
                terms: '["Minimal pembelian 6 botol","Berlaku untuk semua varian","Tidak dapat digabung dengan promo lain"]',
                emoji: "🍀",
                gradient: "from-emerald-500 via-green-500 to-teal-600",
            },
            {
                id: "cmpff4db00004ne4fz2nzckp7",
                code: "FRESHUP-FLASH",
                title: "Flash Sale 15%",
                description: "Harga spesial untuk semua varian",
                type: "percent",
                discount: 15,
                terms: '["Berlaku jam 12:00 - 13:00 WIB","Berlaku untuk semua varian","Tidak dapat digabung dengan promo lain"]',
                emoji: "🔥",
                gradient: "from-pink-500 via-rose-500 to-red-500",
            },
        ],
    });

    // Order + OrderItems
    const order = await prisma.order.create({
        data: {
            id: "cmpjjotob000krm28711yy0ff",
            sessionId: "mpjgvrzaod5kb9nveg",
            customerName: "Farouq",
            customerEmail: "farouqga@gmail.com",
            customerPhone: "085791730657",
            address: "Jl.Mayjen Sukowati",
            city: "Magetan",
            postalCode: "63312",
            total: 40000,
            shipping: 10000,
            status: "delivered",
            paymentMethod: "cod",
            items: {
                create: [
                    { id: "cmpjjotoc000mrm28z61mhibq", productId: "2", quantity: 1, price: 15000 },
                    { id: "cmpjjotoc000nrm28nfy3ljv3", productId: "1", quantity: 1, price: 15000 },
                    { id: "cmpjjotoc000orm28kefqoznr", productId: "3", quantity: 1, price: 0 },
                ],
            },
        },
    });

    console.log("✅ Seed selesai, data awal sudah masuk:", { admin, buyer, order });
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
