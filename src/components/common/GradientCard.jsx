"use client";
import styles from "@/styles/styles";
import React from "react";
import styled from "styled-components";
import "react-multi-carousel/lib/styles.css";
import ProductCard from "@/components/common/ProductCard";
import { useEffect, useRef } from "react";
import { useMediaQuery } from "@chakra-ui/react";


const Gradient = styled.div`
  margin: 20px;
  gap:20px;
  border-radius: ${styles.radius.small};
  background: rgb(255, 255, 255);
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.9893207282913166) 0%,
    rgba(197, 244, 255, 1) 49%,
    rgba(255, 255, 255, 1) 100%
  );
  ${'' /* height: 500px; */}
  padding: ${styles.paddings.large};
  display: flex;
  overflow-x:scroll;

  /* Small devices (phones) */
  @media (max-width: 576px) {
    margin: 10px;
    border-radius: 10px;
  }
`;
const GradientCard = () => {
  const [isLargerThan576] = useMediaQuery('(min-width: 576px)')
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    let scrollAmount = 0;
    const scrollSpeed = 1;  // Speed of scrolling
    const delay = 10;       // Delay between scroll steps
    let scrollInterval;
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (isLargerThan576) {
      const scrollStep = () => {
        scrollAmount += scrollSpeed;
        if (scrollAmount >= maxScroll) {
          scrollAmount = maxScroll;
          clearInterval(scrollInterval);
          // Change direction after reaching end
          setTimeout(() => {
            scrollInterval = setInterval(scrollBackStep, delay);
          }, 1000); // Pause at end before scrolling back
        } else {
          container.scrollLeft = scrollAmount;
        }
      };

      const scrollBackStep = () => {
        scrollAmount -= scrollSpeed;
        if (scrollAmount <= 0) {
          scrollAmount = 0;
          clearInterval(scrollInterval);
          // Change direction after reaching start
          setTimeout(() => {
            scrollInterval = setInterval(scrollStep, delay);
          }, 1000); // Pause at start before scrolling forward
        } else {
          container.scrollLeft = scrollAmount;
        }
      };


      let scrollInterval = setInterval(scrollStep, delay);

      return () => clearInterval(scrollInterval); // Cleanup on component unmount
    }
  }, [isLargerThan576]);


  const products = [
    {
      imageUrl:
        "/assets/images/product/product1.png",
      title: "Product 1",
      description: "Introducing SikaFlex Universal Sealant, your ultimate solution for all sealing and bonding needs. Engineered with advanced polymer technology, SikaFlex offers unparalleled performance, dura.....",
      price: "100",
    },
    {
      imageUrl:
        "/assets/images/product/product1.png",
      title: "Product 2",
      description: "Introducing SikaFlex Universal Sealant, your ultimate solution for all sealing and bonding needs. Engineered with advanced polymer technology, SikaFlex offers unparalleled performance, dura.....",
      price: "150",
    },
    {
      imageUrl:
        "/assets/images/product/product1.png",
      title: "Product 3",
      description: "Introducing SikaFlex Universal Sealant, your ultimate solution for all sealing and bonding needs. Engineered with advanced polymer technology, SikaFlex offers unparalleled performance, dura.....",
      price: "200",
    },
    {
      imageUrl:
        "/assets/images/product/product1.png",
      title: "Product 3",
      description: "Introducing SikaFlex Universal Sealant, your ultimate solution for all sealing and bonding needs. Engineered with advanced polymer technology, SikaFlex offers unparalleled performance, dura.....",
      price: "200",
    },
    {
      imageUrl:
        "/assets/images/product/product1.png",
      title: "Product 3",
      description: "Introducing SikaFlex Universal Sealant, your ultimate solution for all sealing and bonding needs. Engineered with advanced polymer technology, SikaFlex offers unparalleled performance, dura.....",
      price: "200",
    },
    {
      imageUrl:
        "/assets/images/product/product1.png",
      title: "Product 3",
      description: "Introducing SikaFlex Universal Sealant, your ultimate solution for all sealing and bonding needs. Engineered with advanced polymer technology, SikaFlex offers unparalleled performance, dura.....",
      price: "200",
    },
    {
      imageUrl:
        "/assets/images/product/product1.png",
      title: "Product 3",
      description: "Introducing SikaFlex Universal Sealant, your ultimate solution for all sealing and bonding needs. Engineered with advanced polymer technology, SikaFlex offers unparalleled performance, dura.....",
      price: "200",
    },
    {
      imageUrl:
        "/assets/images/product/product1.png",
      title: "Product 3",
      description: "Introducing SikaFlex Universal Sealant, your ultimate solution for all sealing and bonding needs. Engineered with advanced polymer technology, SikaFlex offers unparalleled performance, dura.....",
      price: "200",
    },
    {
      imageUrl:
        "/assets/images/product/product1.png",
      title: "Product 3",
      description: "Introducing SikaFlex Universal Sealant, your ultimate solution for all sealing and bonding needs. Engineered with advanced polymer technology, SikaFlex offers unparalleled performance, dura.....",
      price: "200",
    },
  ];


  return <Gradient ref={containerRef}>
    {products?.map((item, index) => {
      return (
        <ProductCard
          key={index}
          imageUrl={item.imageUrl}
          title={item.title}
          description={item.description}
          price={item.price}
        />
      );
    })}
  </Gradient>;
};

export default GradientCard;
