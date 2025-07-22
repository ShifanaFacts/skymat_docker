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
  const { productFilter, updateFilter, setTriggerFilter, triggerFilter } =
    useFilterContext();
  const { userId, isLoggedIn } = useUserContext();
  //   category id from URL
  const categoryId = params?.slug?.[0];

  useEffect(() => {
    if (categoryId) {
      getProducts(categoryId);
    }
  }, [categoryId, userId, triggerFilter, productFilter]);
  // getting products from selected category from FEAPI
  const getProducts = async (categoryId) => {
    setLoading(true);
    try {
      const productsList = await axios.post(
        "/api/open_gate",
        {
          containerId: ["GetProductsFromCategory"],
          loginId: userId,
          categoryId: Number(categoryId),
          strSearchText:
            productFilter?.[0]?.search?.length > 0
              ? productFilter?.[0]?.search
              : "",
          filters: productFilter,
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
    setTriggerFilter((prev) => prev + 1);
  };

  // SEO: Define meta tags based on category or dynamic product information
  const pageTitle = categoryId
    ? `Products in Category ${categoryId}`
    : "Products List";
  const pageDescription = categoryId
    ? `Browse products in the ${categoryId} category.`
    : "Discover a wide range of products.";

  return (
    <>
      {/* SEO Tags */}
      {/* <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window?.location.href} />
        <meta property="og:image" content="path/to/your/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content="path/to/your/twitter-image.jpg" />

      </Head> */}
      {loading && <LoadingSpinner />}
      <ProductsListView
        productsList={productsList}
        loading={loading}
        appliedFilter={appliedFilter}
      />
    </>
  );
};

export default Products;
