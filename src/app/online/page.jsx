"use client";
import GradientCard from "@/components/common/NewProductsCard";
import ProductsSection from "@/sections/ProductsListing";
import AboutSection from "@/sections/HomeAbout";
import { useEffect, useState } from "react";
import Head from "next/head";
import HomeCarousel from "@/components/common/HomeCarousel";
import VideoBanner from "@/components/common/Video";
import { useUserContext } from "@/contexts/UserContext";
import TestimonialSection from "@/sections/TestimonialSection";
import styles from "@/styles/styles";
import BlogsSection from "@/sections/BlogsSection";
import SectionHeadings from '@/components/common/SectionHeadings';

export default function Home() {
  return (
    <>
      <Head>
        <title>SKYMAT</title>
        <meta name="description" content="e-commerce webiste" />
        <meta property="og:title" content="skymat" />
        <meta property="og:description" content="skymat e-commerce" />
      </Head>

      <HomeCarousel />
      <VideoBanner />
      <AboutSection />
      <SectionHeadings title="NEWLY LAUNCHED" />
      <GradientCard />
      <SectionHeadings title="BLOGS" secondTitle="HAPPY CLIENTS" jc="space-between" />

      <styles.styledElements.FlexContainer ai="center" overflow="hidden">
        <BlogsSection />
        <TestimonialSection />
      </styles.styledElements.FlexContainer>



      {/* <ProductsSection /> */}
    </>
  );
}
