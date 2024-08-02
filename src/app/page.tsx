import Image from "next/image";
import Banner from "@/components/common/Banner";
import ProductsSection from '@/sections/ProductsListing';

export default function Home() {
  return (
    <>
      <Banner />
      <ProductsSection />
      <ProductsSection />
      <ProductsSection />
      <ProductsSection />
      <ProductsSection />
    </>
  );
}
