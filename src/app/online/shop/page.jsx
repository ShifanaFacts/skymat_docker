"use client";
import React, { useEffect, useState } from "react";
import CategoriesPage from "@/sections/Categories";
import axios from "axios";
import { useUserContext } from "@/contexts/UserContext";
import LoadingSpinner from "@/components/animated/Spinner";
import { useFilterContext } from "@/contexts/FilterContext";
import { motion } from "framer-motion";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Shop = () => {
  const [productCategories, setProductCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // context
  const { userId, isLoggedIn } = useUserContext();
  const { updateFilter, setFilterLoading, filterloading } = useFilterContext();

  useEffect(() => {
    getProductCategories();
    // to make search loading false when rendered to shop page
    setFilterLoading(false);
  }, [isLoggedIn, userId]);

  // getting product categories from FEAPI
  const getProductCategories = async () => {
    setLoading(true);
    try {
      const { data } = await axios.post(
        feAPI_opensection,
        {
          containerId: ["GetProductsCategory"],
          loginId: userId || "", // Use empty string if userId is not available
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (data?.[0]?.data?.categories) {
        const categoryData = data[0].data.categories;
        setProductCategories(categoryData);
      } else {
        setProductCategories([]); // Handle case where categories are not found
      }
    } catch (err) {
      setError("Error fetching product categories.");
      console.error("Error fetching product categories: ", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <LoadingSpinner />}
      {error && <p>{error}</p>}
     
        <CategoriesPage productCategories={productCategories} />
    </>
  );
};

export default Shop;
