"use client";
import React from "react";
import styles from "@/styles/styles";
import styled from "styled-components";
import { MdShoppingCartCheckout } from "react-icons/md";
import { VscDebugContinueSmall } from "react-icons/vsc";
import { useMediaQuery } from "@chakra-ui/react";


const CartOverview = () => {
    const [isLargerThan576] = useMediaQuery('(min-width: 576px)')

    return (
        <styles.styledElements.FlexContainer
            width="400px"
            height={isLargerThan576 ? "fit-content" : "auto"}
            br={styles.radius.small}
            fldir="column"
            gap="20px"
            shadow={styles.shadows.primary}
            p={isLargerThan576 ? styles.paddings.medium : styles.paddings.medium}
            position="sticky"
            top="100px"
            jc="space-between"

        >

            <div>
                <h4 style={styles.textStyles.subHeadingStyles}>Summary</h4>
                <styles.styledElements.FlexContainer jc="space-between">
                    <p style={styles.textStyles.paragraphStyles}>Items:</p>
                    <p style={styles.textStyles.paragraphStyles}>2</p>
                </styles.styledElements.FlexContainer>
                <styles.styledElements.FlexContainer jc="space-between">
                    <p style={styles.textStyles.paragraphStyles}>Subtotal: </p>
                    <p style={styles.textStyles.paragraphStyles}>$100.00</p>
                </styles.styledElements.FlexContainer>
                <styles.styledElements.FlexContainer jc="space-between">
                    <p style={styles.textStyles.paragraphStyles}>Tax: </p>
                    <p style={styles.textStyles.paragraphStyles}>$20.00</p>
                </styles.styledElements.FlexContainer>
                <styles.styledElements.FlexContainer jc="space-between">
                    <p style={styles.textStyles.paragraphStyles}>Total: </p>
                    <p style={styles.textStyles.paragraphStyles}>$120.00</p>
                </styles.styledElements.FlexContainer>

            </div>

            <styles.styledElements.FlexContainer fldir="column" gap="10px">

                <styles.styledElements.StyledButton
                    bg={styles.colors.special.primary}
                    color={styles.colors.white[100]}
                    fontSize={styles.textStyles.font.medium}
                    borderRadius="6px"
                    padding={styles.paddings.small}
                    hoverbg={styles.colors.green[400]}
                >
                    Cart Checkout
                    <MdShoppingCartCheckout />

                </styles.styledElements.StyledButton>
                <styles.styledElements.StyledButton
                    bg={styles.colors.yellow[800]}
                    color={styles.colors.white[100]}
                    fontSize={styles.textStyles.font.medium}
                    borderRadius="6px"
                    padding={styles.paddings.small}
                    hoverbg={styles.colors.yellow[700]}
                >
                    Continue Shopping
                    <VscDebugContinueSmall />

                </styles.styledElements.StyledButton>
            </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>
    );
};

export default CartOverview;
