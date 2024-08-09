"use client";
import React, { useEffect, useState } from "react";
import CategoriesPage from "@/sections/Categories";
import axios from "axios";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Shop = () => {
  const [productCategories, setProductCategories] = useState([]);

  useEffect(() => {
    getProductCategories();
  }, []);

  // getting product categories from FEAPI
  const getProductCategories = async () => {
    try {
      const productCategories = await axios.post(
        feAPI_opensection,
        {
          containerId: ["GetProductsCategory"],
          loginId: "",
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (productCategories?.data?.[0]?.data?.categories) {
        const categoryData = productCategories?.data?.[0]?.data?.categories;
        // STK_GRP2_DESC
        // STK_GRP2_DOCNO
        setProductCategories(categoryData);
      }
    } catch (err) {
      console.error("Error fetching product categories: ", err);
    }
  };
  return <CategoriesPage productCategories={productCategories} />;
};
export default Shop;
