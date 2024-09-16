"use client";
import React, { useEffect } from "react";

import { Inter } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { useRouter } from "next/navigation";
// import NProgress from "nprogress";
// import "./nprogress-custom.css";
// import "nprogress/nprogress.css"; // Import the nprogress styles

import NextTopLoader from "nextjs-toploader";

const inter = Inter({ subsets: ["latin"] });
// const OpenSans = Open_Sans({ subsets: ["latin"] });

// NProgress.configure({ showSpinner: false });

export default function RootLayout({ children }) {
  const router = useRouter();

  // useEffect(() => {
  //   const handleStart = () => NProgress.start();
  //   const handleComplete = () => NProgress.done();

  //   // Wrap router methods to trigger NProgress
  //   const originalPush = router.push;
  //   const originalReplace = router.replace;
  //   const originalBack = router.back;

  //   router.push = async (...args) => {
  //     handleStart();
  //     await originalPush(...args);
  //     handleComplete();
  //   };

  //   router.replace = async (...args) => {
  //     handleStart();
  //     await originalReplace(...args);
  //     handleComplete();
  //   };

  //   router.back = async (...args) => {
  //     handleStart();
  //     await originalBack(...args);
  //     handleComplete();
  //   };

  //   // Cleanup on unmount
  //   return () => {
  //     router.push = originalPush;
  //     router.replace = originalReplace;
  //     router.back = originalBack;
  //   };
  // }, [router]);

  return (
    <html lang="en">
      <body className={inter.className}>
        <NextTopLoader
          color="#ffffff"
          easing="ease"
          speed={200}
          zIndex={1600}
          crawlSpeed={200}
          showSpinner={false}
        />
        {children}
        <SpeedInsights/>
      </body>
    </html>
  );
}
