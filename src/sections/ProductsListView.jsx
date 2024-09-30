"use client";
import React, { useEffect, useState } from "react";
import styles from "@/styles/styles";
import ItemCard from "@/components/common/ItemCard";
import { SimpleGrid } from "@chakra-ui/react";
import Filter from "@/components/common/Filter";
import ProductCard from "@/components/common/CardNew";
import NoData from "@/components/common/NoData";
import { useRouter } from "next/navigation";
import { useMediaQuery, Image, Box, Input } from "@chakra-ui/react";
import GlassButton from "@/components/common/GlassButton";
//

const ProductsListView = ({ productsList, loading }) => {
  const [isLargerThan1536] = useMediaQuery("(min-width: 1536px)");
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");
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
    <div>
      {/* filter */}
      {isLargerThan768 ? (
        <div className="flex  2xl:p-8 gap-4 p-2">
          <div>
            <Filter />
          </div>
          <div className="flex flex-wrap  gap-3 px-2">
            {productsList?.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
        </div>
      ) : (
        <div className=" flex flex-wrap  p-4 gap-7  justify-center">
          {productsList?.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductsListView;
