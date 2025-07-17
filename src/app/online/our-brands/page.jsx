"use client";
import React, { useEffect, useState } from "react";
import BrandCards from "@/components/common/BrandsCard";
import styles from "@/styles/styles";
import SectionHeadings from "@/components/common/SectionHeadings";
import axios from "axios";

const page = () => {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    getBrands();
  }, []);

  const getBrands = async () => {
    try {
      const response = await axios.post(
        "/api/open_gate",
        {
          containerId: ["GetBrands"],
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response) {
        setBrands(response.data[0].data.brands);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col gap-5 p-8">
      <SectionHeadings
        title="OUR BRANDS"
        showBBs={false}
        showBT={false}
        jc="center"
      />

      <div className="flex justify-center">
        <BrandCards brands={brands} />
      </div>
    </div>
  );
};

export default page;
