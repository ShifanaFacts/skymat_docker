"use client";
import React from "react";
import Image from "next/image";
import styled from "styled-components";
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";

const ProductDetailsImage = () => {
    const [isLargerThan576] = useMediaQuery('(min-width: 576px)')

    return (
        <styles.styledElements.FlexContainer
            width={isLargerThan576 ? "40%" : "100%"}
            height="100%"
            jc="center"
            ai="center"
            br={styles.radius.medium}
        //   shadow={styles.shadows.primary}
        >
            <Image
                src="/assets/images/product/product1.png"
                alt="Product Details"
                width={500}
                height={500}
            />
        </styles.styledElements.FlexContainer>
    );
};

export default ProductDetailsImage;
