"use client";
import React, { useEffect, useState } from "react";

import { Inter } from "next/font/google";
import { Poppins } from "next/font/google";

import "./globals.css";
import { useRouter } from "next/navigation";
import NextTopLoader from "nextjs-toploader";

const inter = Inter({ subsets: ["latin"] });

const poppins = Poppins({
  subsets: ["latin"], // Add subsets as required (e.g., latin, latin-ext)
  weight: ["400", "500", "700"], // Specify font weights you need
  display: "swap", // Ensures text is visible while font loads
});
// context

export default function RootLayout({ children }) {
  const router = useRouter();
  const [loaderColor, setLoaderColor] = useState("#ffffff");
  useEffect(() => {
    const handleScoller = () => {
      if (window.scrollY > 0) {
        setLoaderColor(
          "linear-gradient(90deg, rgba(56, 161, 219, 1) 27%, rgba(86, 61, 145, 0.96) 100%)"
        );
      } else {
        setLoaderColor("#ffffff");
      }
    };
    window.addEventListener("scroll", handleScoller);
    return () => {
      window.addEventListener("scroll", handleScoller);
    };
  }, []);
  useEffect(() => {
    const setFavicon = () => {
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
      }
      link.type = "image/x-icon";
      link.href = "/favicon.ico"; // path in public folder
    };
    setFavicon();
  }, []);

  return (
    <html lang="en">
      <body className={poppins.className}>
        <NextTopLoader
          color={loaderColor}
          easing="ease"
          speed={200}
          zIndex={1600}
          crawlSpeed={200}
          showSpinner={false}
        />
        {children}
      </body>
    </html>
  );
}
