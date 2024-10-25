"use client";
import React, { useRef, useEffect, useState } from "react";
import styles from "@/styles/styles";
import ProductCard from "@/components/kiosk/ProductCard";
import styled from "styled-components";
import { useMediaQuery } from "@chakra-ui/react";
import LoadingSpinner from "@/components/animated/Spinner";
import { usePathname } from "next/navigation";

const ProductsSection = ({
  productsList,
  loading,
  filterProductList,
  searchFilterText,
}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  if (loading) {
    return <LoadingSpinner />;
  }
  // effects that loads when the component mounts

  // distinuish between search and produt list page
  const params = usePathname();
  const checkSearchIsSearchUI = params?.includes("search");

  return (
    <>
      <styles.styledElements.FlexContainer
        p={isLargerThan576 ? styles.paddings.large : styles.paddings.small}
        gap={isLargerThan576 ? "20px" : "10px"}
        fldir="column"
      >
        {checkSearchIsSearchUI && (
          <p className="text-transform uppercase px-10 font-semibold text-2xl text-white tracking-wider">
            search :
            {filterProductList?.length && filterProductList?.length > 0
              ? decodeURIComponent(searchFilterText)
              : "Not Found"}
            ({filterProductList?.length})
          </p>
        )}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr)) ",
            gap: "20px",
          }}
          className="md:px-6 "
        >
          {productsList?.map((item, index) => (
            <ProductCard
              key={index}
              imageUrl={item?.DED_FILE_NAME}
              title={item?.STKMST_DESC}
              description={item?.STKMST_DESC}
              price={item?.STKPRICE_PRICE}
              productCode={item?.STKMST_DOCNO}
              productRate={item?.STKPRICE_PRICE}
              product={item}
            />
          ))}
        </div>
        {loading && <LoadingSpinner />}
      </styles.styledElements.FlexContainer>
      
    </>
  );
};

export default ProductsSection;
