"use client";
import GradientCard from "@/components/common/NewProductsCard";
import AboutSection from "@/sections/HomeAbout";
import Head from "next/head";
import HomeCarousel from "@/components/common/HomeCarousel";
import VideoBanner from "@/components/common/Video";
import TestimonialSection from "@/sections/TestimonialSection";
import BlogsSection from "@/sections/BlogsSection";
import SectionHeadings from "@/components/common/SectionHeadings";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";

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
};

// const componentsArray = [
//   {
//     id: "1",
//     props: {},
//     title: "Video Banner",
//   },
//   {
//     id: "2",
//     props: {},
//     title: "Home Carousel",
//   },
//   {
//     id: "3",
//     props: {},
//     title: "About Section",
//   },
//   {
//     id: "4",
//     props: {
//       title: "Section heading",
//       showBBs: true,
//       showBT: true,
//       secondTitle: null,
//       jc: "START",
//     },
//     title: "Section Headings",
//   },
//   {
//     id: "5",
//     props: {},
//     title: "Gradient Card",
//   },
//   {
//     id: "6",
//     props: {
//       title: "POPULAR PRODUCTS",
//       showBBs: false,
//       showBT: true,
//       secondTitle: null,
//       jc: "start",
//     },
//     title: "Section Headings",
//   },
//   {
//     id: "7",
//     props: {},
//     title: "Gradient Card",
//   },
//   {
//     id: "8",
//     props: {
//       title: "DISCOUNTED",
//       showBBs: true,
//       showBT: true,
//       secondTitle: null,
//       jc: "start",
//     },
//     title: "Section Headings",
//   },
//   {
//     id: "9",
//     props: {},
//     title: "Gradient Card",
//   },
//   {
//     id: "10",
//     props: {
//       title: "BLOGS",
//       showBBs: true,
//       showBT: true,
//       secondTitle: null,
//       jc: "start",
//     },
//     title: "Section Headings",
//   },
//   {
//     id: "11",
//     props: {},
//     title: "Blogs Section",
//   },
//   {
//     id: "12",
//     props: {
//       title: "HAPPY CLIENTS",
//       showBBs: false,
//       showBT: true,
//       secondTitle: null,
//       jc: "start",
//     },
//     title: "Section Headings",
//   },
//   {
//     id: "13",
//     props: {},
//     title: "Testimonial Section",
//   },
// ];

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

  const renderComponent = (comp, i) => {
    const { title, props = {}, condition } = comp;
    const Component = componentMap[title];

    // Handle responsive conditions if necessary
    if (condition) {
      if (condition === "isLargerThan576" && !isLargerThan576) return null;
      if (condition === "!isLargerThan576" && isLargerThan576) return null;
    }

    return Component ? <Component key={i} {...props} /> : null;
  };


 

  return (
    <>
      <Head>
        <title>SKYMAT</title>
        <meta name="description" content="e-commerce website" />
        <meta property="og:title" content="skymat" />
        <meta property="og:description" content="skymat e-commerce" />
      </Head>
      {componentsArray.map((comp, i) => renderComponent(comp, i))}
    </>
  );
}
