"use client";
import styles from "@/styles/styles";
import React from "react";
import styled from "styled-components";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const BannerCard = styled.div`
  margin: 20px;
  border-radius: ${styles.radius.small};
  background: rgb(255,255,255);
background: linear-gradient(90deg, rgba(255,255,255,0.9893207282913166) 0%, rgba(197,244,255,1) 49%, rgba(255,255,255,1) 100%);
  height: 500px;
  padding: ${styles.paddings.large};
  display: flex;
  align-items: end;
  justify-content: end;

  /* Small devices (phones) */
  @media (max-width: 576px) {
    margin: 10px;
    border-radius: 10px;
  }
`;

const imageStyle = {
  maxWidth: "100%",
  height: "auto",
  objectFit: "contain",
  borderRadius: "10px",
};

const ImageWrapper = styled.div`
  display: flex;
  position: relative;
  z-index: 2;
`;

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 5
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1
  }
};

const Banner = () => {
  return (
    <BannerCard>
    
    </BannerCard>
  );
};

export default Banner;
