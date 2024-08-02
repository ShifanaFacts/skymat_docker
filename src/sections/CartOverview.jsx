"use client";
import React from "react";
import styles from "@/styles/styles";
import styled from "styled-components";

const CartOverview = () => {
    return (
        <styles.styledElements.FlexContainer
            width="400px"
            height="400px"
            br={styles.radius.small}
            fldir="column"
            gap="20px"
            shadow={styles.shadows.primary}
            p={styles.paddings.medium}
            position="sticky"
            top="160px"

        >
            <h4 style={styles.textStyles.subHeadingStyles}>Summary</h4>
            <div>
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

                <styles.styledElements.FlexContainer fldir="column" gap="10px">

                    <styles.styledElements.StyledButton
                        bg={styles.colors.pastelColors.primary1}
                        color={styles.colors.white[100]}
                        fontSize={styles.textStyles.font.medium}
                        borderRadius="6px"
                        padding={styles.paddings.small}
                        hoverBg={styles.colors.special.info}
                    >
                        Checkout
                    </styles.styledElements.StyledButton>
                    <styles.styledElements.StyledButton
                        bg={styles.colors.pastelColors.primary1}
                        color={styles.colors.white[100]}
                        fontSize={styles.textStyles.font.medium}
                        borderRadius="6px"
                        padding={styles.paddings.small}
                        hoverBg={styles.colors.special.info}
                    >
                        Continue shopping
                    </styles.styledElements.StyledButton>
                </styles.styledElements.FlexContainer>


            </div>
            <div>
                {/* <p style={styles.textStyles.paragraphStyles}>
                    Have a coupon? Enter it here.
                </p> */}
            </div>
        </styles.styledElements.FlexContainer>
    );
};

export default CartOverview;
