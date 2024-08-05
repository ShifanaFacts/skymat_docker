"use client";
import Image from "next/image";
import Banner from "@/components/common/Banner";
import ProductsSection from "@/sections/ProductsListing";
import AuthPopup from "@/components/auth/AuthPopup";
import { useState } from "react";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <>
      <AuthPopup
        isLoginOpen={isLoggedIn}
        onCloseLogin={() => {
          setIsLoggedIn(false);
        }}
      />
      <Banner />
      <ProductsSection />
     
    </>
  );
}
