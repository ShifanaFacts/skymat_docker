"use client";

import React from "react";
import styles from "@/styles/styles";
import GradientCard from "@/components/common/NewProductsCard";
import AboutSection from "@/sections/HomeAbout";
import HomeCarousel from "@/components/common/HomeCarousel";
import VideoBanner from "@/components/common/Video";
import TestimonialSection from "@/sections/TestimonialSection";
import BlogsSection from "@/sections/BlogsSection";
import SectionHeadings from "@/components/common/SectionHeadings";
import { useMediaQuery } from "@chakra-ui/react";
// 

const FlexContainer = ({ children }) => {
  const componentMap = {
    "Video Banner": VideoBanner,
    "Home Carousel": HomeCarousel,
    "About Section": AboutSection,
    "Section Headings": SectionHeadings,
    "Gradient Card": GradientCard,
    "Blogs Section": BlogsSection,
    "Testimonial Section": TestimonialSection,
    "Flex Container": FlexContainer,
  };

  const [isLargerThan576] = useMediaQuery("(min-width: 1536px)");

  return (
    <styles.styledElements.FlexContainer fldir={isLargerThan576?"row":"column"} >
      {children.map((child, index) => {
        const Component = componentMap[child];
        return Component ? <Component key={index} /> : null;
      })}
    </styles.styledElements.FlexContainer>
  );
};

export default FlexContainer;
