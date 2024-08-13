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
import { CgDetailsLess } from "react-icons/cg";
import { useRouter } from "next/navigation";


const StyledImage = styled.img`
  width: 50px;
  height: 50px;
`;

const OrdersCard = () => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    const router = useRouter();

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
                        Order Id : #1001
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
                            color: styles.colors.blue[600],
                            fontWeight: "500",
                            border: "1px solid #fcfcfc",
                            padding: styles.paddings.small,
                            borderRadius: styles.radius.small,
                            textDecoration: "underline",
                            cursor: "pointer",

                        }}
                        onClick={()=>router.push('/track-order')}
                    >
                        Track order
                    </p>
                </styles.styledElements.FlexContainer>
            </styles.styledElements.FlexContainer>
            <Button
                style={{
                    background: "rgb(73,206,224)",
                    background: "radial-gradient(circle, rgba(73,206,224,1) 0%, rgba(148,187,233,1) 100%)",
                    color: styles.colors.white[100],
                    display: "flex",
                    gap: "10px",
                }}
            >
                <CgDetailsLess style={{ fontSize: "18px" }} />
            </Button>
        </styles.styledElements.FlexContainer>
    );
};

export default OrdersCard;
