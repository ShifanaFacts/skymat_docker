'use client'
import type { Metadata } from "next";
import { Inter, Open_Sans } from "next/font/google";
import "./globals.css";
import { Provider } from "./chakraProvider";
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
          <Appbar />
          <Header />
          {children}
          {/* <Footer /> */}
        </Provider>
      </body>
    </html>
  );
}
