"use client";
import styles from "@/styles/styles";
import React from "react";
import styled from "styled-components";

const BannerCard = styled.div`
  margin: 20px;
  border-radius: 20px;
  background: rgb(219, 255, 235);
  background: linear-gradient(
    90deg,
    rgba(219, 255, 235, 1) 56%,
    rgba(255, 255, 255, 1) 97%
  );
  height: 500px;
  padding: ${styles.paddings.large};
  display: flex;
  align-items: center;

    /* Small devices (phones) */
@media (max-width: 576px) {
  margin: 10px;
  border-radius: 10px;
}
`;

const Banner = () => {
  return <BannerCard></BannerCard>;
};

export default Banner;
