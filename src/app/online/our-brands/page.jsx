"use client";
import React, { useEffect } from "react";
import BrandCards from "@/components/common/BrandsCard";
import styles from "@/styles/styles";
import SectionHeadings from '@/components/common/SectionHeadings';
import axios from "axios";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const page = () => {

  useEffect(() => {
    getBrands()
  }, [])


  const getBrands = async () => {
    try {
      const response = await axios.post(
        feAPI_opensection,
        {
          containerId: ["GetBrands"]
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log(response.data?.[0]?.data?.brands,'brands');
    } catch (error) {
      console.error(error);
    }
  }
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
