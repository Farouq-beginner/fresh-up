import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import AuthProvider from "@/components/auth-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FreshUp - Segarnya Hidup Sehat | Minuman Buah Segar",
  description: "FreshUp adalah minuman buah segar 100% asli, rendah gula, tanpa pengawet. Tersedia dalam 3 varian: Orange Fresh, Strawberry Blast, dan Mango Boost.",
  keywords: ["FreshUp", "minuman buah", "jus segar", "rendah gula", "tanpa pengawet", "orange", "strawberry", "mango"],
  icons: {
    icon: "/products/logo-no-bg.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AuthProvider>
          {children}
        </AuthProvider>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
