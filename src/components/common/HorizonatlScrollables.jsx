"use client";

import React from "react";
import styles from "@/styles/styles";
import styled from "styled-components";

const StyledWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: fit-content;
  height: fit-content;
  gap: 20px;
  background: #fff;
  padding: 30px 20px;
  border-radius: 5px;
  ${"" /* background: rgb(56, 161, 219);
  background: linear-gradient(
    90deg,
    rgba(56, 161, 219, 1) 27%,
    rgba(86, 61, 145, 0.9641106442577031) 100%
  ); */}
  display: flex;
  justifycontent: center;
  alignitems: center;
`;

const StyledImg = styled.img`
  max-width: 120px;
  height: 100%;
  object-fit: cover;
  border: 1px solid grey;
  border-radius: 7px;
`;

const HorizonatlScrollables = () => {
  return (
    <styles.styledElements.FlexContainer
      gap="20px"
      p="10px"
      style={{
        overflowX: "scroll",
        position: "absolute",
        bottom: "30px",
        left: "0px",
        zIndex: "100",
      }}
    >
      {/* <StyledWrapper>
        <StyledImg src="/assets/images/product/product2.jpg" />
      </StyledWrapper> */}

      <StyledWrapper>
        <h3 style={{ fontWeight: "600", fontSize: "18px" }}>
          Take a look at our popular products
        </h3>
        <styles.styledElements.FlexContainer
          fldir="column"
          gap="10px"
          ai="center"
        >
          <styles.styledElements.FlexContainer gap="10px" jc="space-between">
            <StyledImg src="/assets/images/product/product3.jpg" />
            <StyledImg src="/assets/images/product/product3.jpg" />
            <StyledImg src="/assets/images/product/product2.jpg" />
          </styles.styledElements.FlexContainer>
          <styles.styledElements.FlexContainer gap="10px" jc="space-between">
            <StyledImg src="/assets/images/product/product3.jpg" />
            <StyledImg src="/assets/images/product/product2.jpg" />
            <StyledImg src="/assets/images/product/product2.jpg" />
          </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>
      </StyledWrapper>
    </styles.styledElements.FlexContainer>
  );
};

export default HorizonatlScrollables;
