"use client";

import React, { useState, useEffect } from "react";
import OrderStepper from "@/components/common/Stepper";
import styled from "styled-components";
import styles from "@/styles/styles";
import { CiCalendarDate } from "react-icons/ci";
import { MdOutlineNumbers } from "react-icons/md";
import { TiDocumentText } from "react-icons/ti";
import CartItems from '@/sections/CartItems';
import { useMediaQuery } from "@chakra-ui/react";


const OrderDetailsContainer = styled.div`
  margin: 20px;
  margin-bottom:0px;
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
`;

const spanStyle = {
    fontWeight: "500",
    color: styles.colors.blue[600],
};

const iconStyle = {
    fontSize: "20px",
};
const TrackOrder = () => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    // Assuming you fetch the order status from an API
    const [orderStatus, setOrderStatus] = useState(0);

    useEffect(() => {
        const fetchOrderStatus = async () => {
            const response = {
                status: 2,
            };
            setOrderStatus(response.status);
        };

        fetchOrderStatus();
    }, []);

    // orderlist
    const orderList = [
        {
            SCLS_DOCDATE: "2024-08-13T12:08:18.673",
            SCLS_USER_ID: "100",
            SCLS_DOCSRNO: 39,
            SCLS_ORDER_TYPE: "PUT",
            SCLS_STOCK_DOCNO: "SM4949",
            SCLS_STOCK_DESC: "TRITOSIL MONTAGE ADHESIVE WHITE (12 NOS/BOX)",
            SCLS_QTY: 1,
            SCLS_RATE: 165,
            SCLS_AMOUNT: 165,
            SCLS_CREATED_BY: "100",
            SCLS_CREATED_TS: "2024-08-13T12:08:18.673",
            SCLS_NEW_ID: "08C27E01-D0E3-4327-8FB1-FB7502AB3E7F",
            SCLS_DELIVERY_DATE: null,
            SCLS_MINIMUM_ORDER_QTY: null,
            SCLS_SU: 1,
            SCLS_CONFIRMED_QTY: 1,
            SCLS_ORDER_PLACED_FROM: null
        },
        {
            SCLS_DOCDATE: "2024-08-13T12:08:25.11",
            SCLS_USER_ID: "100",
            SCLS_DOCSRNO: 40,
            SCLS_ORDER_TYPE: "PUT",
            SCLS_STOCK_DOCNO: "SM1501",
            SCLS_STOCK_DESC: "DOUBLE SIDED GLAZING TAPE GREEN 2MMX4MMX20MTR NORTAPE",
            SCLS_QTY: 1,
            SCLS_RATE: 4.4,
            SCLS_AMOUNT: 4.4,
            SCLS_CREATED_BY: "100",
            SCLS_CREATED_TS: "2024-08-13T12:08:25.11",
            SCLS_NEW_ID: "FF33E314-BDCA-4DBE-8534-5083D1AB10A9",
            SCLS_DELIVERY_DATE: null,
            SCLS_MINIMUM_ORDER_QTY: null,
            SCLS_SU: 1,
            SCLS_CONFIRMED_QTY: 1,
            SCLS_ORDER_PLACED_FROM: null
        },
        {
            SCLS_DOCDATE: "2024-08-13T12:08:26.563",
            SCLS_USER_ID: "100",
            SCLS_DOCSRNO: 41,
            SCLS_ORDER_TYPE: "PUT",
            SCLS_STOCK_DOCNO: "SM1504",
            SCLS_STOCK_DESC: "DOUBLE SIDED GLAZING TAPE WHITE&WHITE 0.8MMX19MMX50MTR NORTAPE",
            SCLS_QTY: 1,
            SCLS_RATE: 38.5,
            SCLS_AMOUNT: 38.5,
            SCLS_CREATED_BY: "100",
            SCLS_CREATED_TS: "2024-08-13T12:08:26.563",
            SCLS_NEW_ID: "D82AF1AF-9B49-47BA-9B05-DC9E74651810",
            SCLS_DELIVERY_DATE: null,
            SCLS_MINIMUM_ORDER_QTY: null,
            SCLS_SU: 1,
            SCLS_CONFIRMED_QTY: 1,
            SCLS_ORDER_PLACED_FROM: null
        },
        {
            SCLS_DOCDATE: "2024-08-13T12:08:27.673",
            SCLS_USER_ID: "100",
            SCLS_DOCSRNO: 42,
            SCLS_ORDER_TYPE: "PUT",
            SCLS_STOCK_DOCNO: "SM1503",
            SCLS_STOCK_DESC: "DOUBLE SIDED GLAZING TAPE RED&WHITE 0.8MMX19MMX50MTR NORTAPE",
            SCLS_QTY: 1,
            SCLS_RATE: 0,
            SCLS_AMOUNT: 0,
            SCLS_CREATED_BY: "100",
            SCLS_CREATED_TS: "2024-08-13T12:08:27.673",
            SCLS_NEW_ID: "43E7AFDF-7081-4C0F-AF88-A2D954E9753F",
            SCLS_DELIVERY_DATE: null,
            SCLS_MINIMUM_ORDER_QTY: null,
            SCLS_SU: 1,
            SCLS_CONFIRMED_QTY: 1,
            SCLS_ORDER_PLACED_FROM: null
        }
    ];


    return (
        <>
            <OrderDetailsContainer>
                <h2 style={styles.textStyles.headingStyles}>Track Your Order</h2>
                <OrderStepper activeStep={orderStatus} />
                <styles.styledElements.FlexContainer
                    gap="20px"
                    fldir={!isLargerThan576&&"column"}
                    p={styles.paddings.medium}
                    br={styles.radius.small}
                    shadow={styles.shadows.primary}
                    jc="center"
                // width="fit-content"
                >
                    <p
                        style={{
                            ...styles.textStyles.paragraphStyles,
                            fontWeight: "500",
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                        }}
                    >
                        <MdOutlineNumbers />
                        Order ID: <span style={spanStyle}>123456789</span>
                    </p>{" "}
                 
                    <p
                        style={{
                            ...styles.textStyles.paragraphStyles,
                            fontWeight: "500",
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                        }}
                    >
                        <TiDocumentText />
                        Order Document: <span style={{ ...spanStyle, textDecoration: "underline", cursor: "pointer" }}>download</span>
                    </p>{" "}
                 
                    <p
                        style={{
                            ...styles.textStyles.paragraphStyles,
                            fontWeight: "500",
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                        }}
                    >
                        <CiCalendarDate style={iconStyle} /> Order Placed On:{" "}
                        <span style={spanStyle}>Aug 10, 2024</span>
                    </p>{" "}
                 
                    <p
                        style={{
                            ...styles.textStyles.paragraphStyles,
                            fontWeight: "500",
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                        }}
                    >
                        <CiCalendarDate style={iconStyle} /> Estimated Delivery On:{" "}
                        <span style={spanStyle}>Aug 20, 2024</span>
                    </p>
                </styles.styledElements.FlexContainer>
            </OrderDetailsContainer>
            <styles.styledElements.FlexContainer p={styles.paddings.large} >
                <CartItems title="Ordered Items" w="100%" productsList={orderList} showRemoveButton={false}/>
            </styles.styledElements.FlexContainer>
        </>
    );
};

export default TrackOrder;
