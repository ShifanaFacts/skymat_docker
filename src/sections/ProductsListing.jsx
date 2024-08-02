"use client";
import React from "react";
import styles from "@/styles/styles";
import ProductCard from "@/components/common/ProductCard";
import styled from "styled-components";

const CardsContainer = styled.div`
  display: flex;
  gap: 20px;
  overflow-x:scroll;
`;

const ProductsSection = () => {
  const products = [
    {
      imageUrl:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
      title: "Product 1",
      description: "This is a description for product 1.",
      price: "100",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
      title: "Product 2",
      description: "This is a description for product 2.",
      price: "150",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
      title: "Product 3",
      description: "This is a description for product 3.",
      price: "200",
    },
  ];

  return (
    <>
      <styles.styledElements.FlexContainer
        p={styles.paddings.large}
        gap="20px"
        fldir="column"
      >
        <div>
          <h2 style={styles.textStyles.headingStyles}>NEWLY LAUNCHED</h2>
        </div>
        <CardsContainer>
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
