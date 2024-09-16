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
import ProdctLoadingArrayList from "./ProductLoading";
import NoData from "./NoDataKiosk";
//

const CardsContainer = styled.div`
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
  padding: ${styles.paddings.small};
  -ms-overflow-style: none;
  scrollbar-width: none;
  justify-content: center;

  /* Small devices (phones) */
  @media (max-width: 576px) {
    gap: 10px;
  }
  /* Medium devices (tablets) */
  @media (min-width: 768px) {
  }
  /* Large devices (desktops) */
  @media (min-width: 992px) {
  }
  /* Extra large devices (large desktops) */
  @media (min-width: 1200px) {
  }
  /* XXL devices (extra large desktops) */
  @media (min-width: 1400px) {
  }
`;

const SearchProductListPage = ({ searchFilterText }) => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const { userId } = useUserContext();
  const {
    searchFunctionTrigger,
    updateFilter,
    setSearchFunctionTrigger,
    setFilterLoading,
    filterloading,
  } = useFilterContext();
  const [filterProductList, setFilterProductList] = useState([]);
  const { enqueueSnackbar } = useSnackbar();

  console.log(filterloading, "filterloading");
  const handleSearch = async () => {
    try {
      const response = await axios.post(
        feAPI_opensection,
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
        setSearchFunctionTrigger(false);
        setFilterLoading(false);
      } else {
      }
    } catch (err) {
      setSearchFunctionTrigger(false);
      setFilterLoading(false);
      enqueueSnackbar(`Error fetching products list: ${err}`, {
        autoHideDuration: 3000,
        variant: "warning",
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
      });
    }
  };
  //
  useEffect(() => {
    if (searchFilterText) {
      handleSearch();
    }
  }, [searchFunctionTrigger]);

  // effects that loads when the component mounts
  return (
    <>
      <styles.styledElements.FlexContainer
        // ai="center"
        p={isLargerThan576 ? styles.paddings.large : styles.paddings.small}
        gap={isLargerThan576 ? "20px" : "10px"}
        fldir="column"
      >
        <p className="text-transform uppercase px-10 font-semibold text-2xl text-white tracking-wider">
          search :
          {filterProductList?.length > 0 ? searchFilterText : "Not Found"}(
          {filterProductList?.length})
        </p>
        <CardsContainer>
          {filterProductList?.map((item, index) => {
            return (
              <ProductCard
                key={index}
                imageUrl="https://skymat.cloudtb.online/FactsERP_ProductImages/600ml_sousage_gun.png"
                title={item?.STKMST_DESC}
                description={item?.STKMST_DESC}
                price={item?.STKPRICE_PRICE}
                productCode={item?.STKMST_DOCNO}
                productRate={item?.STKPRICE_PRICE}
              />
            );
          })}
        </CardsContainer>
      </styles.styledElements.FlexContainer>
      {filterloading && <ProdctLoadingArrayList />}
    </>
  );
};

export default SearchProductListPage;
