'use client'
import React from "react";
import { SimpleGrid } from "@chakra-ui/react";
import ItemCard from '@/components/common/ItemCard';
import styles from '@/styles/styles';
import { RiShoppingBag4Fill } from "react-icons/ri";
import SectionHeadings from '@/components/common/SectionHeadings';



const CategoriesPage = ({ productCategories }) => {
    return (
        <styles.styledElements.FlexContainer fldir="column" gap="20px" p={styles.paddings.large}>
            <SectionHeadings title="SHOP" showBBs={false} showBT={false} jc="center" />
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
