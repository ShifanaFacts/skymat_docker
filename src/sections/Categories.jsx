'use client'
import React from "react";
import { SimpleGrid } from "@chakra-ui/react";
import ItemCard from '@/components/common/ItemCard';
import styles from '@/styles/styles';
import { RiShoppingBag4Fill } from "react-icons/ri";


const CategoriesPage = ({ productCategories }) => {
    return (
        <styles.styledElements.FlexContainer fldir="column" gap="20px" p={styles.paddings.large}>
            <h2 style={{ ...styles.textStyles.headingStyles, display: "flex", gap:"5px",justifyContent: "center", alignItems: "center" }}>Shop <RiShoppingBag4Fill />
            </h2>
            <styles.styledElements.FlexContainer jc="center">
                <SimpleGrid columns={[1, 2, 3, 4]} spacing="40px">
                    {productCategories?.map((category, index) => (
                        <ItemCard key={index} category={category} />
                    ))}
                </SimpleGrid>
            </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>
    );
};

export default CategoriesPage;
