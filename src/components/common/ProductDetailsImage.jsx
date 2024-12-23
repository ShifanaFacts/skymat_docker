"use client";
import React, { useState } from "react";
import Image from "next/image";
import styled from "styled-components";
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";

// Styled components
const ImageContainer = styled.div`
  position: relative; /* To position the zoom lens and zoomed image absolutely */
  overflow: hidden;
  border-radius: 10px;
  cursor: crosshair;
  max-height: 100%;
`;

const ProductDetailsImage = ({ productVarientImage }) => {
  const [lensPosition, setLensPosition] = useState({ top: 0, left: 0 });
  const [showZoomedImage, setShowZoomedImage] = useState(false);

  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");

  const handleMouseMove = (e) => {
    const container = e.currentTarget;
    const { left, top, width, height } = container.getBoundingClientRect();
    const lensSize = 100; // Lens size

    let x = e.clientX - left;
    let y = e.clientY - top;

    // Ensure the lens is within bounds
    if (x > width - lensSize) x = width - lensSize;
    if (y > height - lensSize) y = height - lensSize;
    if (x < lensSize / 2) x = lensSize / 2;
    if (y < lensSize / 2) y = lensSize / 2;

    setLensPosition({
      left: x - lensSize / 2,
      top: y - lensSize / 2,
    });

    // Show the zoomed image on hover
    setShowZoomedImage(true);
  };

  const handleMouseLeave = () => {
    setShowZoomedImage(false);
  };

  return (
    <styles.styledElements.FlexContainer
      width={isLargerThan576 ? "40%" : "100%"}
      height={isLargerThan576 ? "600px" : "300px"}
      jc="center"
      ai="center"
      br={styles.radius.medium}
    // shadow={styles.shadows.primary}
    >
      <ImageContainer
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {productVarientImage && (
          // <Image
          //   src={productVarientImage}
          //   alt="Product Details"
          //   width={isLargerThan480 ? 400 : 200}
          //   height={isLargerThan480 ? 400 : 200}
          // />
          <img
            src={productVarientImage}
            alt="Product Details"
            width="100%"
            maxHeight="500px"
            style={{ maxHeight: "100%", objectFit: "contain" }}
          />
        )}


      </ImageContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default ProductDetailsImage;
