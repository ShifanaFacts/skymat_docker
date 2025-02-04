"use client";
import React, { useState, useRef } from "react";
import styled from "styled-components";
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";

const ImageContainer = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 10px;
  cursor: crosshair;
  width: 100%;
  height: 100%;
`;

const ZoomLens = styled.div`
  position: absolute;
  border: 2px solid rgba(0, 0, 0, 0.1);
  background: rgba(255, 255, 255, 0.2);
  pointer-events: none;
  z-index: 10;
`;

const ZoomedImageContainer = styled.div`
  position: absolute;
  top: 0;
  right: -200px;
  width: 400px;
  height: 400px;
  overflow: hidden;
  border: 1px solid #ddd;
  border-radius: 10px;
  display: none;

  @media (max-width: 768px) {
    display: none !important;
  }
`;

const ProductDetailsImage = ({ 
  productVarientImage, 
  additionalImages = [] 
}) => {
  const [lensPosition, setLensPosition] = useState({ top: 0, left: 0 });
  const [showZoomedImage, setShowZoomedImage] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const imageContainerRef = useRef(null);

  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");

  const handleMouseMove = (e) => {
    if (!imageContainerRef.current || !isLargerThan768) return;

    const container = imageContainerRef.current;
    const { left, top, width, height } = container.getBoundingClientRect();
    const lensSize = 100;

    let x = e.clientX - left;
    let y = e.clientY - top;

    // Boundary checks
    x = Math.max(lensSize / 2, Math.min(x, width - lensSize / 2));
    y = Math.max(lensSize / 2, Math.min(y, height - lensSize / 2));

    setLensPosition({
      left: x - lensSize / 2,
      top: y - lensSize / 2,
    });

    setShowZoomedImage(true);
  };

  const handleMouseLeave = () => {
    setShowZoomedImage(false);
  };

  const images = [productVarientImage, ...additionalImages].filter(Boolean);

  return (
    <styles.styledElements.FlexContainer
      width={isLargerThan576 ? "40%" : "100%"}
      height={isLargerThan576 ? "600px" : "300px"}
      jc="center"
      ai="center"
      br={styles.radius.medium}
      position="relative"
    >
      <ImageContainer
        ref={imageContainerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {images[currentImageIndex] && (
          <>
            <img
              src={images[currentImageIndex]}
              alt="Product Details"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
            />
            {isLargerThan768 && showZoomedImage && (
              <>
                <ZoomLens
                  style={{
                    left: lensPosition.left,
                    top: lensPosition.top,
                    width: "200px",  // Adjust zoom lens size based on screen size
                    height: "100px",
                  }}
                />
                <ZoomedImageContainer
                  style={{
                    display: showZoomedImage ? "block" : "none",
                    backgroundImage: `url(${images[currentImageIndex]})`,
                    backgroundSize: `${imageContainerRef.current?.offsetWidth * 2}px ${imageContainerRef.current?.offsetHeight * 2}px`,
                    backgroundPosition: `-${lensPosition.left * 2}px -${lensPosition.top * 2}px`,
                  }}
                />
              </>
            )}
          </>
        )}
      </ImageContainer>

      {images.length > 1 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "10px",
            gap: "10px",
          }}
        >
          {images.map((img, index) => (
            <div
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              style={{
                width: "50px",
                height: "50px",
                border: index === currentImageIndex ? "2px solid blue" : "1px solid #ddd",
                borderRadius: "5px",
                cursor: "pointer",
                overflow: "hidden",
              }}
            >
              <img
                src={img}
                alt={`Thumbnail ${index + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          ))}
        </div>
      )}
    </styles.styledElements.FlexContainer>
  );
};

export default ProductDetailsImage;
