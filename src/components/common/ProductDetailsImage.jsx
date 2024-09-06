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
`;

const ZoomLens = styled.div`
    position: absolute;
    border: 2px solid #000;
    width: 100px; /* Lens size */
    height: 100px; /* Lens size */
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.5);
    pointer-events: none; /* Prevent the lens from blocking mouse events */
    transform: translate(-50%, -50%);
    display: ${props => (props.show ? 'block' : 'none')}; /* Show/Hide lens */
`;

const ZoomedImage = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 200%; /* Adjust according to zoom level */
    height: 200%; /* Adjust according to zoom level */
    background-image: url('/assets/images/product/product1.png'); /* Same image URL as the main image */
    background-size: 500% 500%; /* Scale the background image */
    transform: scale(2); /* Zoom factor */
    transform-origin: 0 0; /* Zoom from top-left corner */
    display: ${props => (props.show ? 'block' : 'none')}; /* Show/Hide zoomed image */
    border: 1px solid red; /* Add a border for visibility */
`;

const ProductDetailsImage = () => {
    const [lensPosition, setLensPosition] = useState({ top: 0, left: 0 });
    const [showZoomedImage, setShowZoomedImage] = useState(false);

    const [isLargerThan576] = useMediaQuery('(min-width: 576px)');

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
            height="100%"
            jc="center"
            ai="center"
            br={styles.radius.medium}
            // shadow={styles.shadows.primary}
        >
            <ImageContainer
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                <Image
                    src={`https://skymat.cloudtb.online/FactsERP_ProductImages/600ml_sousage_gun.png`}
                    alt="Product Details"
                    width={500}
                    height={500}
                />
                {/* <ZoomLens
                    style={{ top: lensPosition.top, left: lensPosition.left }}
                    show={showZoomedImage}
                />
                <ZoomedImage
                    style={{
                        top: `-${lensPosition.top}px`,
                        left: `-${lensPosition.left}px`,
                    }}
                    show={showZoomedImage}
                /> */}
            </ImageContainer>
        </styles.styledElements.FlexContainer>
    );
};

export default ProductDetailsImage;
