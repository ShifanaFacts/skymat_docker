"use client";
import React, { useEffect,useState } from "react";

import { Inter } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { useRouter } from "next/navigation";

import NextTopLoader from "nextjs-toploader";

const inter = Inter({ subsets: ["latin"] });
  // context

export default function RootLayout({ children }) {
  const router = useRouter();
  const [loaderColor, setLoaderColor] = useState("#ffffff");
  useEffect(()=>{
    const handleScoller=()=>{
      if(window.scrollY>0){
        setLoaderColor("linear-gradient(90deg, rgba(56, 161, 219, 1) 27%, rgba(86, 61, 145, 0.96) 100%)")
      }else{
        setLoaderColor("#ffffff")
      }
    }
   window.addEventListener("scroll",handleScoller)
   return()=>{window.addEventListener("scroll",handleScoller)}
  },[])
  return (
    <html lang="en">
      <body className={inter.className}>
        <NextTopLoader
          color={loaderColor}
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
