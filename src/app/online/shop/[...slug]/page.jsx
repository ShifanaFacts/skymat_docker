"use client";
import React, { useEffect, useState } from "react";
import ProductsListView from "@/sections/ProductsListView";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { useFilterContext } from "@/contexts/FilterContext";
import LoadingSpinner from "@/components/animated/Spinner";
import { useUserContext } from "@/contexts/UserContext";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Products = () => {
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const router = useRouter();
  const params = useParams();

  // context
  const { productFilter, updateFilter,setTriggerFilter,triggerFilter } = useFilterContext();
  const { userId, isLoggedIn } = useUserContext();

  //   category id from URL
  const categoryId = params?.slug?.[0];

  useEffect(() => {
    if (categoryId) {
      getProducts(categoryId);
    }
  }, [categoryId, userId, triggerFilter]);
  // getting products from selected category from FEAPI
  const getProducts = async (categoryId) => {
    setLoading(true);
    try {
      const productsList = await axios.post(
        feAPI_opensection,
        {
          containerId: ["GetProductsFromCategory"],
          loginId: userId,
          categoryId: Number(categoryId),
          strSearchText: productFilter?.[0]?.search?.length > 0 && productFilter?.[0]?.search,
          filters: productFilter
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (productsList?.data?.[0]?.data?.products) {
        const productsData = productsList?.data?.[0]?.data?.products;
        setProductsList(productsData);
        setLoading(false);
      }
    } catch (err) {
      setLoading(false);
      setError("Error fetching products list.");
      console.error("Error fetching products list: ", err);
    }
  };

  // 
  const appliedFilter = () => {
    setTriggerFilter((prev) => prev + 1)
  }

  return (
    <>
      {loading && <LoadingSpinner />}
      <ProductsListView productsList={productsList} loading={loading} appliedFilter={appliedFilter} />;
    </>
  );
};

export default Products;
