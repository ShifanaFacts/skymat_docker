"use client";
import { useEffect, useState, Suspense } from "react";
import dynamic from 'next/dynamic';


import GradientCard from "@/components/common/NewProductsCard";
import AboutSection from "@/sections/HomeAbout";
import Head from "next/head";
import HomeCarousel from "@/components/common/HomeCarousel";
import FlexContainer from "@/components/common/FlexContainer";
import VideoBanner from "@/components/common/Video";
import SectionHeadings from "@/components/common/SectionHeadings";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import LoadingSpinner from "@/components/animated/Spinner";

// import TestimonialSection from "@/sections/TestimonialSection";
// import BlogsSection from "@/sections/BlogsSection";

const TestimonialSection = dynamic(() => import('@/sections/TestimonialSection'), {
  suspense: true
});
const BlogsSection = dynamic(() => import('@/sections/BlogsSection'), {
  suspense: true
});


// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

// Map titles to actual components
const componentMap = {
  "Video Banner": VideoBanner,
  "Home Carousel": HomeCarousel,
  "About Section": AboutSection,
  "Section Headings": SectionHeadings,
  "Gradient Card": GradientCard,
  "Blogs Section": BlogsSection,
  "Testimonial Section": TestimonialSection,
  "Flex Container": FlexContainer
};

export default function Home() {
  const [componentsArray, setComponentsArray] = useState([]);
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  useEffect(() => {
    const getLayout = async () => {
      try {
        const homeLayout = await axios.post(
          feAPI_opensection,
          {
            containerId: ["GetLayout"],
            layoutName: "homepage",
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (homeLayout?.data?.[0]?.data.customlayout?.[0]?.layoutData) {
          const layoutData = JSON.parse(
            homeLayout?.data?.[0]?.data.customlayout?.[0]?.layoutData
          );
          setComponentsArray(layoutData);
        }
      } catch (err) {
        console.error("Error fetching layout: ", err);
      }
    };

    getLayout();
  }, []);

  if (componentsArray?.length === 0) {
    return <LoadingSpinner />
  }
  const renderComponent = (comp, i) => {
    const { title, props = {}, condition } = comp;
    const Component = componentMap[title];
    if (condition) {
      if (condition === "isLargerThan576" && !isLargerThan576) return null;
      if (condition === "!isLargerThan576" && isLargerThan576) return null;
    }

    return Component ? <Component key={i} {...props} /> : null;
  };
  return (
    <>
      {/* <Head>
        <title>SKYMAT</title>
        <meta name="description" content="e-commerce website" />
        <meta property="og:title" content="skymat" />
        <meta property="og:description" content="skymat e-commerce" />
      </Head> */}
      <Suspense fallback={<div>Loading...</div>}>
        {componentsArray.map((comp, i) => renderComponent(comp, i))}
      </Suspense>
    </>
  );
}
