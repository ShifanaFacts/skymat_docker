import Image from "next/image";
import Appbar from "@/components/common/Appbar";
import Header from "@/components/common/Header";
import Banner from "@/components/common/Banner";
import ProductsSection from '@/sections/ProductsListing';

export default function Home() {
  return (
    <>
      <Appbar />
      <Header />
      <Banner />
      <ProductsSection />
    </>
  );
}
