'use client'
import type { Metadata } from "next";
import { Inter, Open_Sans } from "next/font/google";
import "./globals.css";
import { Provider } from "./chakraProvider";
import { FilterProvider } from '@/contexts/FilterContext';
import { CartProvider } from '@/contexts/CartContext';
import Appbar from "@/components/common/Appbar";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

const inter = Inter({ subsets: ["latin"] });
const OpenSans = Open_Sans({
  subsets: ["latin"],
});

// export const metadata: Metadata = {
//   title: "SKYMAT",
//   description: "E-commerce application",
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Provider>
          <FilterProvider>
            <CartProvider>
              <Appbar />
              <Header />
              {children}
              <Footer />
            </CartProvider>
          </FilterProvider>
        </Provider>
      </body>
    </html>
  );
}
