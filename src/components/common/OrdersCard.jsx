"use client";
import React from "react";
import { useMediaQuery } from "@chakra-ui/react";
import styles from "@/styles/styles";
import styled from "styled-components";
import { Button } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { TbListDetails } from "react-icons/tb";
import Link from "next/link";


const StyledImage = styled.img`
  width: 30px;
  height: 30px;
`;

const spanStyle = {
    fontSize: "14px",
    color: styles.colors.blue[600],
    fontWeight: "500",
};

const OrdersCard = ({ order }) => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    const router = useRouter();

    // functions
    const date = new Date(order?.SAL_DOCDATE);
    const formattedDate = format(date, "MMMM do, yyyy, h:mm a");

    return (
        <styles.styledElements.FlexContainer
            br={styles.radius.medium}
            bgc={styles.colors.white[300]}
            shadow={styles.shadows.primary}
            height="fit-content"
            fldir={isLargerThan576 ? "row" : "column"}
            gap={isLargerThan576&&"10px"}
            ai="center"
            jc="space-between"
            p={styles.paddings.small}
        >
            {isLargerThan576 && (
                <styles.styledElements.FlexContainer jc="start" width="100px">
                    <StyledImage src="/assets/icons/box.png" />
                </styles.styledElements.FlexContainer>
            )}

            <styles.styledElements.FlexContainer
                fldir={isLargerThan576 ? "row" : "column"}
                gap={isLargerThan576 ? "10px" : "0px"}
            >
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
                            padding: isLargerThan576&&styles.paddings.small,
                            borderRadius: styles.radius.small,
                        }}
                    >
                        Date: <span style={spanStyle}>{formattedDate}</span>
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
                            padding: isLargerThan576&&styles.paddings.small,
                            borderRadius: styles.radius.small,
                        }}
                    >
                        Order Id : <span style={spanStyle}>#{order?.SAL_DOCNO}</span>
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
                            padding: isLargerThan576&&styles.paddings.small,
                            borderRadius: styles.radius.small,
                            textDecoration: "underline",
                            cursor: "pointer",
                        }}
                        onClick={() => router.push("/online/track-order")}
                    >
                        Track order
                    </p>
                </styles.styledElements.FlexContainer>
            </styles.styledElements.FlexContainer>
            <Link href={`/online/order-details/${order?.SAL_DOCNO}`}>
            <Button
                style={{
                    width: !isLargerThan576 && "100%",
                    background: "rgb(73,206,224)",
                    background:
                        "radial-gradient(circle, rgba(73,206,224,1) 0%, rgba(148,187,233,1) 100%)",
                    color: styles.colors.white[100],
                    display: "flex",
                    gap: "5px",
                    // flexDirection:"column",
                }}
                // onClick={() => router.push(``)}
            >
               
                <TbListDetails style={{ fontSize: "28px" }} />
                <span style={{ fontSize: "12px", fontWeight: "400" }}>Details</span>
            </Button>
            </Link>
        </styles.styledElements.FlexContainer>
    );
};

export default OrdersCard;
