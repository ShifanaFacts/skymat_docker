"use client";
import React from "react";
import BrandCards from "@/components/common/BrandsCard";
import styles from "@/styles/styles";
import SectionHeadings from '@/components/common/SectionHeadings';


const page = () => {
  const logos = [
    { src: "/assets/images/logo/2.png", alt: "Brand 2" },
    { src: "/assets/images/logo/1.png", alt: "Brand 1" },
    { src: "/assets/images/logo/3.png", alt: "Brand 3" },
    { src: "/assets/images/logo/4.png", alt: "Brand 3" },
    { src: "/assets/images/logo/5.png", alt: "Brand 3" },
    { src: "/assets/images/logo/6.png", alt: "Brand 3" },
  ];

  return (
    <styles.styledElements.FlexContainer fldir="column" gap="20px" p={styles.paddings.large}>
            <SectionHeadings title="OUR BRANDS" showBBs={false} showBT={false} jc="center" />
    <styles.styledElements.FlexContainer >
      <BrandCards logos={logos} />
    </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default page;
