"use client";
import React, { useState } from "react";
import styled from "styled-components";
import styles from "@/styles/styles";
import ProductDetailsImage from "@/components/common/ProductDetailsImage";
import { MdAddShoppingCart } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";
import ProductCard from "@/components/common/ProductCard";
import { useMediaQuery } from "@chakra-ui/react";
import { useUserContext } from "@/contexts/UserContext";
import { useSnackbar } from "notistack";



const ProductDetails = () => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    // context
    const { isLoggedIn, userId } = useUserContext();
    const { enqueueSnackbar } = useSnackbar();

    // functions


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
       <></>
    );
};

export default ProductDetails;
