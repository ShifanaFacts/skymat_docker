"use client";
import React, { useRef, useEffect } from "react";
import styles from "@/styles/styles";
import ProductCard from "@/components/common/ProductCard";
import styled from "styled-components";
import { useMediaQuery } from "@chakra-ui/react";




const CardsContainer = styled.div`
  display: flex;
  gap: 20px;
  overflow-x:scroll;
  padding: ${styles.paddings.small};

 -ms-overflow-style: none;  
  scrollbar-width: none;  

  /* Small devices (phones) */
@media (max-width: 576px) {
  gap: 10px;
}
/* Medium devices (tablets) */
@media (min-width: 768px) {
}
/* Large devices (desktops) */
@media (min-width: 992px) {
}
/* Extra large devices (large desktops) */
@media (min-width: 1200px) {
}
/* XXL devices (extra large desktops) */
@media (min-width: 1400px) {
}
`;

const ProductsSection = () => {
  const [isLargerThan576] = useMediaQuery('(min-width: 576px)')
  

  // effects that loads when the component mounts
 
  // products array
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

  return (
    <>
      <styles.styledElements.FlexContainer
        p={isLargerThan576 ? styles.paddings.large : styles.paddings.small}
        gap={isLargerThan576 ? "20px" : "10px"}
        fldir="column"
      >
        <div>
          <h2 style={{ ...styles.textStyles.headingStyles, marginTop: isLargerThan576 ? "0px" : "20px" }}>NEWLY LAUNCHED</h2>
        </div>
        <CardsContainer >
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
        </CardsContainer>
      </styles.styledElements.FlexContainer>
    </>
  );
};

export default ProductsSection;
