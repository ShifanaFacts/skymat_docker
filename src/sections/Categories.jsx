'use client'
import React from "react";
import { SimpleGrid } from "@chakra-ui/react";
import ItemCard from '@/components/common/ItemCard';
import styles from '@/styles/styles';

const categories = [
    {
        name: "Sealants",
        image: "/assets/images/product/product1.jpg",
    },
    {
        name: "Adhesives",
        image: "/assets/images/product/product2.jpg",
    },
    {
        name: "Tapes",
        image: "/assets/images/product/product3.jpg",
    },
    {
        name: "Hardware",
        image: "/assets/images/product/product1.png",
    },
    {
        name: "PU Foams",
        image: "/assets/images/product/product1.png",
    },
    {
        name: "Product (On Request)",
        image: "/assets/images/product/product1.jpg",
    },
    {
        name: "Our Brands",
        image: "/assets/images/product/product1.jpg",
    }
];

const CategoriesPage = () => {
    return (
        <styles.styledElements.FlexContainer fldir="column" gap="20px" p={styles.paddings.large}>
            <h2 style={{ ...styles.textStyles.headingStyles, display: "flex", justifyContent: "center" }}>Shop</h2>
            <styles.styledElements.FlexContainer jc="center">
                <SimpleGrid columns={[1, 2, 3, 4]} spacing="40px">
                    {categories.map((category) => (
                        <ItemCard key={category.name} category={category} />
                    ))}
                </SimpleGrid>
            </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>
    );
};

export default CategoriesPage;
