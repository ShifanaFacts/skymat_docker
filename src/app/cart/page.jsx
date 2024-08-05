"use client";
import React from "react";
import styles from "@/styles/styles";
import CartOverview from "@/sections/CartOverview";
import CartItems from "@/sections/CartItems";
import CartTop from "@/components/common/CartTop";
import { useMediaQuery } from "@chakra-ui/react";

const Cart = () => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    return (
        <styles.styledElements.FlexContainer
            p={isLargerThan576 ? styles.paddings.large : styles.paddings.small}
            fldir="column"
            bgc={styles.colors.white[200]}
        >
            {/* <CartTop/> */}
            <styles.styledElements.FlexContainer
                jc="space-between"
                fldir={isLargerThan576 ? "row" : "column"}
                gap="20px"
            >
                <CartItems />
                <CartOverview />
            </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>
    );
};

export default Cart;
