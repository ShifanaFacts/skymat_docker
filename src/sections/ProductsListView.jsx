"use client";
import React, { useEffect, useState } from "react";
import styles from "@/styles/styles";
import ItemCard from "@/components/common/ItemCard";
import { SimpleGrid } from "@chakra-ui/react";
import Filter from "@/components/common/Filter";
import ProductCard from "@/components/common/CardNew";
import NoData from "@/components/common/NoData";
import { useRouter } from "next/navigation";
import { useMediaQuery } from "@chakra-ui/react";

const ProductsListView = ({ productsList, loading }) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 1024px)");
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");

  const router = useRouter();

  if (!loading && productsList?.length === 0) {
    return (
      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          alignItems: "center",
          padding: "20px",
          flexDirection: "column",
        }}
      >
        <img src="/assets/icons/empty.svg" style={{ width: "300px" }} alt="" />
        <p style={styles.textStyles.paragraphStyles}>
          Nothing found!{" "}
          <span
            style={{ cursor: "pointer", color: "blue" }}
            onClick={() => router.back()}
          >
            GO BACK
          </span>
        </p>
      </div>
    );
  }

  return (
    <div >
    {/* filter */}
    {isLargerThan576 ? (
      <div className="flex w-full  p-8 gap-4">
        <div className="w-8/12">
          <Filter />
        </div>
  
        <div className="w-1/12 flex flex-wrap gap-10">
          {productsList?.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      </div>
    ) : (
      <div className=" flex flex-wrap gap-3 p-4  justify-center ">
        {productsList?.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    )}
  </div>
  
  );
};

export default ProductsListView;
