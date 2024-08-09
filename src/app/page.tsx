"use client";
import GradientCard from '@/components/common/NewProductsCard';
import ProductsSection from "@/sections/ProductsListing";
import AboutSection from '@/sections/HomeAbout';
import AuthPopup from "@/components/auth/AuthPopup";
import { useState } from "react";
import Head from "next/head";
import HomeCarousel from '@/components/common/HomeCarousel';
import VideoBanner from '@/components/common/Video';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <>
      <Head>
        <title>SKYMAT</title>
        <meta name="description" content="e-commerce webiste" />
        <meta property="og:title" content="skymat" />
        <meta property="og:description" content="skymat e-commerce" />
      </Head>

      <AuthPopup
        isLoginOpen={isLoggedIn}
        onCloseLogin={() => {
          setIsLoggedIn(false);
        }}
      />
      <HomeCarousel />
      <VideoBanner/>
      <AboutSection />
      <GradientCard />
      {/* <ProductsSection /> */}
    </>
  );
}
