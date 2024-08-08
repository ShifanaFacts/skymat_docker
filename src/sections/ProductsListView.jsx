"use client";
import React, { useEffect, useState } from "react";
import styles from "@/styles/styles";
import ItemCard from "@/components/common/ItemCard";
import { SimpleGrid } from "@chakra-ui/react";
import Filter from '@/components/common/Filter';

const ProductsListView = () => {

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
        },
    ];
    return (
        <styles.styledElements.FlexContainer p={styles.paddings.large} gap="40px">
            {/* filter */}
            <Filter />
            {/* productslist */}
            <styles.styledElements.FlexContainer>
                <SimpleGrid columns={[1, 2, 3]} spacing="40px">
                    {categories.map((category) => (
                        <ItemCard key={category.name} category={category} />
                    ))}
                </SimpleGrid>
            </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>
    );
};

export default ProductsListView;
