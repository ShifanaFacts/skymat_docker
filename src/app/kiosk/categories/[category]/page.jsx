"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import ProductsSection from "@/components/kiosk/ProductsList";
import { useParams } from "next/navigation";
import axios from "axios";
import { useUserContext } from "@/contexts/UserContext";
import { useFilterContext } from "@/contexts/FilterContext";
import NoData from "@/components/kiosk/NoDataKiosk";
import LoadingSpinner from "@/components/animated/Spinner";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const CategoryDetails = () => {
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [pageNumber, setPageNumber] = useState(1);
  const itemsPerPage = 15;
  const observer = useRef();

  // context
  const { userId, isLoggedIn } = useUserContext();
  const { filterText, searchFunctionTrigger } = useFilterContext();
  //
  const params = useParams();
  const category = params?.category;

  // Fetch products when pageNumber changes
  useEffect(() => {
    fetchProducts();
  }, [pageNumber, searchFunctionTrigger]);

  // const fetchProducts = async () => {
  //   setLoading(true);
  //     try {
  //       const response = await axios.post(
  //         feAPI_opensection,
  //         {
  //           containerId: ["GetProductsFromCategory"],
  //           loginId: userId,
  //           categoryId: Number(category),
  //           itemsPerPage: itemsPerPage,
  //           pageNumber: pageNumber,
  //           strSearchText:filterText
  //         },
  //         {
  //           headers: {
  //             "Content-Type": "application/json",
  //           },
  //         }
  //       );
  //       if (response) {
  //         setLoading(false);
  //         const productsData = response?.data?.[0]?.data?.products || [];
  //         if (productsList?.length > 0) {
  //           setProductsList((prevProducts) => [
  //             ...prevProducts,
  //             ...productsData,
  //           ]);
  //           console.log(productsData, "productsData");
  //         } else {
  //           setProductsList(productsData);
  //         }

  //         setHasMore(productsData?.length === itemsPerPage);
  //       }
  //     } catch (err) {
  //       setLoading(false);
  //       setError("Error fetching products list.");
  //       console.error("Error fetching products list: ", err);
  //     }
  // };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.post("/api/datafetch/getData/", {
        containerId: ["GetProductsFromCategory"],
        loginId: userId,
        categoryId: Number(category),
        itemsPerPage: itemsPerPage,
        pageNumber: pageNumber,
        strSearchText: filterText,
      });
      console.log(response, "response");
      if (response.data) {
        setProductsList(response.data?.[0]?.data?.products || []);
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching products list:", err);
      setError("Error fetching products list.");
      setLoading(false);
    }
  };
  //
  const lastElementRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer?.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPageNumber((prevPage) => prevPage + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );

  if (error) return <div>{error}</div>;
  if (productsList?.length === 0) return <NoData />;

  return (
    <div>
      <ProductsSection
        productsList={productsList}
        lastElementRef={lastElementRef}
      />
      {loading && <LoadingSpinner />}
    </div>
  );
};

export default CategoryDetails;
