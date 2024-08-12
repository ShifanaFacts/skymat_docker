"use client";
import React, { useState } from "react";
import styled from "styled-components";
import styles from "@/styles/styles";
import ProductDetailsImage from "@/components/common/ProductDetailsImage";
import { MdAddShoppingCart } from "react-icons/md";
import ProductCard from "@/components/common/ProductCard";
import { useMediaQuery } from "@chakra-ui/react";
import { useUserContext } from '@/contexts/UserContext';
import { useSnackbar } from 'notistack';



const StyledButton = styled.button`
  color: white;
  display: flex;
  align-items: center;
  background: ${styles.colors.blue[600]};
  color: ${styles.colors.white[100]};
  padding: 10px 40px;
  border-radius: ${styles.radius.small};
  gap: 10px;
  &:hover {
    background: ${styles.colors.blue[500]};
  }
`;

const StyledContainer = styled.div`
  display: flex;
  overflow-x: scroll;
  gap: 20px;
  padding:${styles.paddings.large};
  
`;

const SimilarProductCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: ${styles.paddings.medium};
  border: 1px solid ${styles.colors.gray[200]};
  border-radius: ${styles.radius.small};
`;





const ProductDetails = () => {
    const [isLargerThan576] = useMediaQuery('(min-width: 576px)')

    // context
    const { isLoggedIn, userId } = useUserContext();
    const { enqueueSnackbar } = useSnackbar();


    // functions

    const handleAddToCartClick = () => {
        if (isLoggedIn) {
            enqueueSnackbar('logged in ',
                {
                    autoHideDuration: 3000,
                    variant: 'success',
                    anchorOrigin: { vertical: 'bottom', horizontal: 'right' },
                })

        } else {
            enqueueSnackbar('please login',
                {
                    autoHideDuration: 3000,
                    variant: 'error'
                })

        }
    };

    // products array
    const products = [
        {
            imageUrl: "/assets/images/product/product1.png",
            title: "Product 1",
            description: "This is a description for product 1.",
            price: "100",
        },
        {
            imageUrl: "/assets/images/product/product1.png",
            title: "Product 2",
            description: "This is a description for product 2.",
            price: "150",
        },
        {
            imageUrl: "/assets/images/product/product1.jpg",
            title: "Product 3",
            description: "This is a description for product 3.",
            price: "200",
        },
        {
            imageUrl: "/assets/images/product/product1.jpg",
            title: "Product 3",
            description: "This is a description for product 3.",
            price: "200",
        },
        {
            imageUrl: "/assets/images/product/product1.jpg",
            title: "Product 3",
            description: "This is a description for product 3.",
            price: "200",
        },
        {
            imageUrl: "/assets/images/product/product1.jpg",
            title: "Product 3",
            description: "This is a description for product 3.",
            price: "200",
        },
        {
            imageUrl: "/assets/images/product/product1.jpg",
            title: "Product 3",
            description: "This is a description for product 3.",
            price: "200",
        },
        {
            imageUrl: "/assets/images/product/product1.jpg",
            title: "Product 3",
            description: "This is a description for product 3.",
            price: "200",
        },
        {
            imageUrl: "/assets/images/product/product1.jpg",
            title: "Product 3",
            description: "This is a description for product 3.",
            price: "200",
        },
    ];
    return (
        <>
            <styles.styledElements.FlexContainer fldir={isLargerThan576 ? "row" : "column"} p={isLargerThan576 ? styles.paddings.large : styles.paddings.small} gap="20px">
                <ProductDetailsImage />
                <styles.styledElements.FlexContainer
                    fldir="column"
                    width={isLargerThan576 ? "60%" : "100%"}
                    gap={isLargerThan576 ? "40px" : "20px"}
                    // shadow={styles.shadows.primary}
                    p={isLargerThan576 ? styles.paddings.medium : styles.paddings.small}
                >
                    <styles.styledElements.FlexContainer fldir="column">
                        <h2
                            style={{
                                ...styles.textStyles.productDetailsTitle,
                                margin: 0,
                                fontSize: "32px",
                            }}
                        >
                            Sika AG Sealant
                        </h2>
                    </styles.styledElements.FlexContainer>
                    <styles.styledElements.FlexContainer fldir="column" gap="10px">
                        <p style={{ ...styles.textStyles.paragraphStyles, textAlign: "justify" }}>
                            "At vero eos et accusamus et iusto odio dignissimos ducimus qui
                            blanditiis praesentium voluptatum deleniti atque corrupti quos
                            dolores et quas molestias excepturi sint occaecati cupiditate non
                            provident, similique sunt in culpa qui officia deserunt mollitia
                            animi, id est laborum et dolorum fuga. Et harum quidem rerum
                            facilis est et expedita distinctio. Nam libero tempore, cum soluta
                            nobis est eligendi optio cumque nihil impedit
                        </p>
                    </styles.styledElements.FlexContainer>
                    <styles.styledElements.FlexContainer ai="center" gap="10px">
                        <span>Price : $100</span>
                    </styles.styledElements.FlexContainer>
                    <styles.styledElements.FlexContainer ai="center" gap="10px">
                        <StyledButton onClick={handleAddToCartClick}>
                            Add to Cart
                            <MdAddShoppingCart style={{ fontSize: "18px" }} />
                        </StyledButton>
                    </styles.styledElements.FlexContainer>
                </styles.styledElements.FlexContainer>
            </styles.styledElements.FlexContainer>
            {/* Similar Products Section */}
            <styles.styledElements.FlexContainer
                fldir="column"
                p={isLargerThan576 ? styles.paddings.xlarge : styles.paddings.medium}
            >
                <h3 style={styles.textStyles.headingStyles}>Related Products</h3>
                <StyledContainer
                >
                    {products?.map((item, index) => {
                        return (
                            <ProductCard
                                key={index}
                                imageUrl={item.imageUrl}
                                title={item.title}
                                description={item.description}
                                price={item.price}
                            />
                        );
                    })}
                </StyledContainer>
            </styles.styledElements.FlexContainer>
        </>
    );
};

export default ProductDetails;
