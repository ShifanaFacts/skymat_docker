"use client";
import GradientCard from "@/components/common/NewProductsCard";
import AboutSection from "@/sections/HomeAbout";
import { useEffect, useState } from "react";
import Head from "next/head";
import HomeCarousel from "@/components/common/HomeCarousel";
import VideoBanner from "@/components/common/Video";
import { useUserContext } from "@/contexts/UserContext";
import TestimonialSection from "@/sections/TestimonialSection";
import styles from "@/styles/styles";
import BlogsSection from "@/sections/BlogsSection";
import SectionHeadings from "@/components/common/SectionHeadings";
import HorizonatlScrollables from "@/components/common/HorizonatlScrollables";
import { useMediaQuery } from "@chakra-ui/react";

export default function Home() {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  return (
    <>
      <Head>
        <title>SKYMAT</title>
        <meta name="description" content="e-commerce webiste" />
        <meta property="og:title" content="skymat" />
        <meta property="og:description" content="skymat e-commerce" />
      </Head>

      <HomeCarousel />
      {/* {isLargerThan576 && <VideoBanner />} */}
      {/* home about section */}
      {/* <HorizonatlScrollables/> */}
      <AboutSection />
      {/* heading component */}
      <SectionHeadings title="NEWLY LAUNCHED" />
      {/* scrolling cards */}
      <GradientCard />
      {isLargerThan576 && (
        <SectionHeadings
          title="BLOGS"
          secondTitle="HAPPY CLIENTS"
          jc="space-between"
        />
      )}
      {!isLargerThan576 && <SectionHeadings title="BLOGS" />}
      <styles.styledElements.FlexContainer
        fldir={isLargerThan576 ? "row" : "column"}
        ai="center"
        overflow="hidden"
      >
        {/* blogs section */}
        <BlogsSection />
        {!isLargerThan576 && <SectionHeadings title="HAPPY CLIENTS" />}
        <styles.styledElements.FlexContainer
          fldir={isLargerThan576 ? "row" : "column"}
          ai="center"
          overflow="hidden"
        ></styles.styledElements.FlexContainer>
        {/* testimonial section */}
        <TestimonialSection />
      </styles.styledElements.FlexContainer>
    </>
  );
}
