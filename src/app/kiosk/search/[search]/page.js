"use client";
import React, { useRef, useEffect, useState } from "react";
import styles from "@/styles/styles";
import ProductCard from "@/components/kiosk/ProductCard";
import styled from "styled-components";
import { useMediaQuery } from "@chakra-ui/react";
import LoadingSpinner from "@/components/animated/Spinner";
import { useFilterContext } from "@/contexts/FilterContext";
import { useSnackbar } from "notistack";
import axios from "axios";
import { useUserContext } from "@/contexts/UserContext";
import LoadingProductCards from "@/components/common/LoadingProductCards";
import { useParams } from "next/navigation";
import ProductsSection from "@/components/kiosk/ProductsList"
//
//

const SearchProductListPage = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const { userId } = useUserContext();
  const { updateFilter, setFilterLoading, filterloading } = useFilterContext();
  const [filterProductList, setFilterProductList] = useState([]);
  const { enqueueSnackbar } = useSnackbar();
  const params = useParams();
  const searchFilterText = params?.search;

  const handleSearch = async () => {
    try {
      const response = await axios.post(
        '/api/open_gate',
        {
          containerId: ["GetProductsFromCategory"],
          loginId: userId,
          categoryId: null,
          itemsPerPage: null,
          pageNumber: null,
          strSearchText: searchFilterText,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response) {
        const productsData = response?.data?.[0]?.data?.products || [];
        setFilterProductList(productsData);
        updateFilter(productsData);
        setFilterLoading(false);
      } else {
      }
    } catch (err) {
      setFilterLoading(false);
      enqueueSnackbar(`Error fetching products list: ${err}`, {
        autoHideDuration: 3000,
        variant: "warning",
        // anchorOrigin: { vertical: "bottom", horizontal: "center" },
      });
    }
  };
  //
  useEffect(() => {
    if (searchFilterText) {
      handleSearch();
    }
  }, []);

  // effects that loads when the component mounts
  return (
    <>
      {filterloading ? (
        <LoadingProductCards />
      ) : (
    <ProductsSection productsList={filterProductList} filterProductList={filterProductList} searchFilterText={searchFilterText}/>
      )}
      {/* ------------------ */}
    </>
  );
};

export default SearchProductListPage;
