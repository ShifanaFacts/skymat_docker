"use client";
import React, { useState, useEffect, useRef } from "react";
import styles from "@/styles/styles";
import TestimonialCard from "@/components/common/TestimonialCard";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import SectionHeadings from "@/components/common/SectionHeadings";
const TestimonialSection = () => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [currentCard, setCurrentCard] = useState(0);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    getTestimonialDetails();
  }, []);

  const getTestimonialDetails = async () => {
    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["GetTestimonials"],
      });

      if (response?.data?.[0]?.data?.testimonials) {
        const data = response?.data?.[0]?.data?.testimonials;
        const activeTestimonials = data.filter((item) => item.IsActive == 1);
        setTestimonials(activeTestimonials);
      }
    } catch (error) {
      toast({
        title: "Error loading testimonial.",
        description: "Could not fetch testimonial details.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const nextOrPrevClick = (type) => {
    if (type == "next" && currentCard < testimonials.length - 1) {
      setCurrentCard((prev) => prev + 1);
    }
    if (type == "next" && currentCard > testimonials.length - 1) {
      setCurrentCard(1);
    }
    if (type == "prev" && currentCard > 0) {
      setCurrentCard((prev) => prev - 1);
    }
    if (type == "prev" && currentCard == 0) {
      setCurrentCard(0);
    }
  };

  const containerRef = useRef(null);

  return (
    <styles.styledElements.FlexContainer
      fldir="column"
      gap="20px"
      p={isLargerThan576 ? styles.paddings.medium : styles.paddings.small}
    >
      {!isLargerThan576 && (
        <SectionHeadings
          title="Testimonials"
          showBottomBorder={true}
          showTopBorder={true}
        />
      )}
      <styles.styledElements.FlexContainer
        gap="20px"
        p={isLargerThan576 ? styles.paddings.medium : styles.paddings.small}
        style={{ overflowX: "scroll" }}
        ref={containerRef}
        jc={isLargerThan576 ? "" : "center"}
      >
        {testimonials?.map((item, i) => {
          if (currentCard == i) {
            return (
              <TestimonialCard
                nextOrPrevClick={nextOrPrevClick}
                key={i}
                name={item}
              />
            );
          }
        })}
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default TestimonialSection;
