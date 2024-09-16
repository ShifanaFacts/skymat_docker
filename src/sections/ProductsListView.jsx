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
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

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
        <img src="/assets/icons/empty.svg" style={{ width: "300px" }} alt=""/>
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
    <styles.styledElements.FlexContainer p={styles.paddings.large} gap="40px">
      {/* filter */}
      {isLargerThan576 && <Filter />}

      {/* productslist */}
      <styles.styledElements.FlexContainer>
        {/* <SimpleGrid columns={[1, 2, 3]} spacing="40px">
                    <ProductCard />
                    {categories.map((category) => (
                        <ItemCard key={category.name} category={category} />
                    ))}
                </SimpleGrid> */}
        {isLargerThan576 ? (
          // <SimpleGrid columns={[1, 2, 3]} spacing="40px">
          <styles.styledElements.FlexContainer style={{ flexWrap: "wrap" }} jc="start" gap="40px">
            {productsList?.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
            </styles.styledElements.FlexContainer>
          // </SimpleGrid>
        ) : (
          <styles.styledElements.FlexContainer style={{ flexWrap: "wrap" }} jc="center" gap="10px">
            {productsList?.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </styles.styledElements.FlexContainer>
        )}
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default ProductsListView;
