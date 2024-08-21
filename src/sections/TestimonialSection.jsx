"use client";
import React, { useState, useEffect, useRef } from "react";
import styles from "@/styles/styles";
import TestimonialCard from "@/components/common/TestimonialCard";
import { useMediaQuery } from "@chakra-ui/react";

const TestimonialSection = () => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [currentCard, setCurrentCard] = useState(0);
  const [dummyArr, setDummyArr] = useState([0, 1, 2, 3, 4, 5, 6])

  const nextOrPrevClick = (type) => {
    if (type == "next" && currentCard < dummyArr.length - 1) {
      setCurrentCard((prev) => prev + 1);
    }
    if (type == "next" && currentCard > dummyArr.length - 1) {
      setCurrentCard(1);
    }
    if (type == "prev" && currentCard > 0) {
      setCurrentCard((prev) => prev - 1);
    }
    if (type == "prev" && currentCard == 0) {
      setCurrentCard(1);
    }

  }

  const containerRef = useRef(null);

  // useEffect(() => {
  //   const container = containerRef.current;
  //   let scrollAmount = 0;
  //   const scrollSpeed = 0.4; // Speed of scrolling
  //   const delay = 10; // Delay between scroll steps
  //   let scrollInterval;
  //   const maxScroll = container.scrollWidth - container.clientWidth;
  //   if (isLargerThan576) {
  //     const scrollStep = () => {
  //       scrollAmount += scrollSpeed;
  //       if (scrollAmount >= maxScroll) {
  //         scrollAmount = maxScroll;
  //         clearInterval(scrollInterval);
  //         // Change direction after reaching end
  //         setTimeout(() => {
  //           scrollInterval = setInterval(scrollBackStep, delay);
  //         }, 1000); // Pause at end before scrolling back
  //       } else {
  //         container.scrollLeft = scrollAmount;
  //       }
  //     };

  //     const scrollBackStep = () => {
  //       scrollAmount -= scrollSpeed;
  //       if (scrollAmount <= 0) {
  //         scrollAmount = 0;
  //         clearInterval(scrollInterval);
  //         // Change direction after reaching start
  //         setTimeout(() => {
  //           scrollInterval = setInterval(scrollStep, delay);
  //         }, 1000); // Pause at start before scrolling forward
  //       } else {
  //         container.scrollLeft = scrollAmount;
  //       }
  //     };

  //     let scrollInterval = setInterval(scrollStep, delay);

  //     return () => clearInterval(scrollInterval); // Cleanup on component unmount
  //   }
  // }, [isLargerThan576]);

  return (
    <styles.styledElements.FlexContainer
      fldir="column"
      gap="20px"
      p={isLargerThan576?styles.paddings.medium:styles.paddings.small}
    
    >
      {/* <h3 style={styles.textStyles.headingStyles}>HAPPY CLIENTS</h3> */}
      <styles.styledElements.FlexContainer
        gap="20px"
        p={isLargerThan576?styles.paddings.medium:styles.paddings.small}
        style={{ overflowX: "scroll" }}
        ref={containerRef}
        jc={isLargerThan576?"":"center"}
      >
        {dummyArr?.map((item) => {
          if (currentCard == item) {
            return <TestimonialCard nextOrPrevClick={nextOrPrevClick} index={item} name={item} />

          }
        })}

      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default TestimonialSection;
