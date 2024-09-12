"use client";
import React, { useRef, useEffect,useState } from "react";
import styles from "@/styles/styles";
import ProductCard from "@/components/kiosk/ProductCard";
import styled from "styled-components";
import { useMediaQuery } from "@chakra-ui/react";
import LoadingSpinner from "@/components/animated/Spinner";

const CardsContainer = styled.div`
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
  padding: ${styles.paddings.small};
  -ms-overflow-style: none;
  scrollbar-width: none;
  justify-content: center;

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

const ProductsSection = ({ productsList, loading, lastElementRef}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  if (loading) {
    return <LoadingSpinner />;
  }
  // effects that loads when the component mounts

  return (
    <>
      <styles.styledElements.FlexContainer
        ai="center"
        p={isLargerThan576 ? styles.paddings.large : styles.paddings.small}
        gap={isLargerThan576 ? "20px" : "10px"}
        fldir="column"
      >
        {/* <div>
                    <h2
                        style={{
                            ...styles.textStyles.headingStyles,
                            marginTop: isLargerThan576 ? "0px" : "20px",
                        }}
                    >
                        NEWLY LAUNCHED
                    </h2>
                </div> */}
        <CardsContainer>
          {productsList?.map((item, index) => {
            return (
              <ProductCard
                key={index}
                imageUrl="https://skymat.cloudtb.online/FactsERP_ProductImages/600ml_sousage_gun.png"
                title={item?.STKMST_DESC}
                description={item?.STKMST_DESC}
                price={item?.STKPRICE_PRICE}
                productCode={item?.STKMST_DOCNO}
                productRate={item?.STKPRICE_PRICE}
               ref={index === productsList.length - 1 ? lastElementRef : null}
              />
            );
          })}
        </CardsContainer>
        {loading && <LoadingSpinner />}
      </styles.styledElements.FlexContainer>
    </>
  );
};

export default ProductsSection;
