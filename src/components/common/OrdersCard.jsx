"use client";
import React from "react";
import { useMediaQuery } from "@chakra-ui/react";
import styles from "@/styles/styles";
import styled from "styled-components";
import { MdOutlineMail } from "react-icons/md";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { FaRegUser } from "react-icons/fa";
import { Button } from "@chakra-ui/react";
import { FaRegEdit } from "react-icons/fa";
import { GrView } from "react-icons/gr";

const StyledImage = styled.img`
  width: 50px;
  height: 50px;
`;

const OrdersCard = () => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    return (
        <styles.styledElements.FlexContainer
            br={styles.radius.medium}
            bgc={styles.colors.white[300]}
            shadow={styles.shadows.primary}
            height="fit-content"
            fldir="row"
            gap="10px"
            ai="center"
            jc="space-between"
            p={styles.paddings.small}
        >
            <styles.styledElements.FlexContainer jc="start" width="100px">
                <StyledImage src="/assets/icons/man.png" />
            </styles.styledElements.FlexContainer>
            <styles.styledElements.FlexContainer fldir="row" gap="10px">
                <styles.styledElements.FlexContainer
                    p={styles.paddings.small}
                    br={styles.radius.small}
                    ai="center"
                >
                    <p
                        style={{
                            ...styles.textStyles.paragraphStyles,
                            color: styles.colors.black[500],
                            fontWeight: "500",
                            border: "1px solid #fcfcfc",
                            padding: styles.paddings.small,
                            borderRadius: styles.radius.small,
                        }}
                    >
                        20/12/2023
                    </p>
                </styles.styledElements.FlexContainer>
                <styles.styledElements.FlexContainer
                    p={styles.paddings.small}
                    br={styles.radius.small}
                    ai="center"
                >
                    <p
                        style={{
                            ...styles.textStyles.paragraphStyles,
                            color: styles.colors.black[500],
                            fontWeight: "500",
                            border: "1px solid #fcfcfc",
                            padding: styles.paddings.small,
                            borderRadius: styles.radius.small,
                        }}
                    >
                        INV100
                    </p>
                </styles.styledElements.FlexContainer>
            </styles.styledElements.FlexContainer>
            <Button
                style={{
                    background: styles.colors.yellow[700],
                    color: styles.colors.white[100],
                    display: "flex",
                    gap: "10px",
                }}
            >
                <GrView style={styles.iconDefaultStyle} />
            </Button>
        </styles.styledElements.FlexContainer>
    );
};

export default OrdersCard;
