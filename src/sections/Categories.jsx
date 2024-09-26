"use client";
import React from "react";
import { SimpleGrid } from "@chakra-ui/react";
import ItemCard from "@/components/common/ItemCard";
import styles from "@/styles/styles";
import SectionHeadings from "@/components/common/SectionHeadings";
import { useMediaQuery } from "@chakra-ui/react";

const CategoriesPage = ({ productCategories }) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 1024px)");
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");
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
        {isLargerThan480 ? (
          <SimpleGrid columns={isLargerThan576?[1, 2,3,4]:[1, 2]} spacing="40px">
            {productCategories?.map((category, index) => (
              <ItemCard key={index} category={category} />
            ))}
          </SimpleGrid>
        ) : (
          <styles.styledElements.FlexContainer
            gap="20px"
            style={{ flexWrap: "wrap" }}
            jc="center"
          >
            {productCategories?.map((category, index) => (
              <ItemCard key={index} category={category} />
            ))}
          </styles.styledElements.FlexContainer>
        )}
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default CategoriesPage;
