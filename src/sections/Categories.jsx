"use client";
import React from "react";
import { Box, Grid } from "@chakra-ui/react";
import ItemCard from "@/components/common/ItemCard";
import styles from "@/styles/styles";
import SectionHeadings from "@/components/common/SectionHeadings";
import { useMediaQuery } from "@chakra-ui/react";

const CategoriesPage = ({ productCategories }) => {
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");

  return (
    <styles.styledElements.FlexContainer
      fldir="column"
      gap="20px"
      p={styles.paddings.large}
    >
      <SectionHeadings
        title="SHOP"
        showBBs={false}
        showBT={false}
        jc="center"
      />
      <styles.styledElements.FlexContainer jc="center">
        <Grid
          templateColumns={
            isLargerThan1024
              ? "repeat(4, 1fr)" // 4 columns for large screens
              : isLargerThan768
              ? "repeat(3, 1fr)" // 3 columns for medium screens
              : "repeat(2, 1fr)" // 2 columns for small devices (like mobile)
          }
          gap={6} // You can adjust this value for spacing between grid items
        >
          {productCategories?.map((category, index) => (
            <Box key={index}>
              <ItemCard category={category} />
            </Box>
          ))}
        </Grid>
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default CategoriesPage;
