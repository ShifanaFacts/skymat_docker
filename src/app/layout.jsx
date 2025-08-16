"use client";
import React, { useEffect, useState } from "react";

import { Inter } from "next/font/google";
import { Poppins } from "next/font/google";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";

import "./globals.css";
import { useRouter } from "next/navigation";
import NextTopLoader from "nextjs-toploader";

const inter = Inter({ subsets: ["latin"] });

const poppins = Poppins({
  subsets: ["latin"], // Add subsets as required (e.g., latin, latin-ext)
  weight: ["400", "500", "700"], // Specify font weights you need
  display: "swap", // Ensures text is visible while font loads
});
// google analytics
const GA_MEASUREMENT_ID = "G-77KYCBXVPN";

export default function RootLayout({ children }) {
  const router = useRouter();
  const [loaderColor, setLoaderColor] = useState("#ffffff");

  const pathname = usePathname();
  const searchParams = useSearchParams();
  // Track route changes
  useEffect(() => {
    if (!pathname) return;

    const url = pathname + searchParams.toString();
    window.gtag?.("config", GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }, [pathname, searchParams]);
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

  return (
    <html lang="en">
      {/* Load Google Analytics */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `}
      </Script>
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
