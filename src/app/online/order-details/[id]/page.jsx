"use client";

import React, { useState, useEffect } from "react";
import OrderStepper from "@/components/common/Stepper";
import styled from "styled-components";
import styles from "@/styles/styles";
import { CiCalendarDate } from "react-icons/ci";
import { MdOutlineNumbers } from "react-icons/md";
import { TiDocumentText } from "react-icons/ti";
import OrderItems from "@/sections/OrderItems";
import { useParams } from "next/navigation";
import { useUserContext } from "@/contexts/UserContext";
import axios from "axios";
import { format } from 'date-fns';
import DownloadPDFButton from '@/components/common/DownloadPDF';
import { useMediaQuery } from "@chakra-ui/react";


const OrderDetailsContainer = styled.div`
  margin: 20px;
  margin-bottom: 0px;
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

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const OrderDetails = () => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
    // Assuming you fetch the order status from an API
    const [orderStatus, setOrderStatus] = useState(0);
    const [orderList, setOrderList] = useState([]);
    const [formattedDate, setFormattedDate] = useState('');

    const { id } = useParams();
    // context
    const { userId } = useUserContext();

    useEffect(() => {
        if (id && userId) {
            getOrderDetails(id);
        }
    }, [id, userId]);

    // useEffect(() => {
    //     const fetchOrderStatus = async () => {
    //         const response = {
    //             status: 1,
    //         };
    //         setOrderStatus(response.status);
    //     };

    //     fetchOrderStatus();
    // }, []);



    // functions

    const getOrderDetails = async (id) => {
        try {
            const response = await axios.post(
                feAPI_opensection,
                {
                    containerId: ["GetOrdersDetails"],
                    customerID: userId,
                    orderId: id,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            if (response) {
              const theData = response?.data?.[0]?.data?.webordersdetails;
                setOrderList(theData);
                if (theData?.[0]?.SALDET_DOCDATE) {
                    const date = new Date(theData?.[0]?.SALDET_DOCDATE);
                    const Dateformatted = format(date, "MMMM do, yyyy, h:mm a");
                    setFormattedDate(Dateformatted);
                }
            }
        } catch (error) {
            console.error(error);
            return null;
        }
    };


    return (
        <>
            <OrderDetailsContainer>
                <h2 style={styles.textStyles.headingStyles}>Order details</h2>
                <OrderStepper activeStep={orderStatus} />
                <styles.styledElements.FlexContainer
                    gap="20px"
                    style={{ marginBottom: "20px" }}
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
                            fontSize:!isLargerThan576 && "12px",
                            fontWeight: "500",
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                        }}
                    >
                        <MdOutlineNumbers />
                        Order ID: <span style={spanStyle}>{id}</span>
                    </p>{" "}
                    
                    <div
                        style={{
                            ...styles.textStyles.paragraphStyles,
                            fontSize:!isLargerThan576 && "12px",
                            fontWeight: "500",
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                        }}
                    >
                        <TiDocumentText />
                        Order Document:{" "}
                        <span
                            style={{
                                ...spanStyle,
                                textDecoration: "underline",
                                cursor: "pointer",
                            }}
                        >
                            <DownloadPDFButton orderId={id} orderDetails={orderList}/>
                        </span>
                    </div>{" "}
               
                    <p
                        style={{
                            ...styles.textStyles.paragraphStyles,
                            fontSize:!isLargerThan576 && "12px",
                            fontWeight: "500",
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                        }}
                    >
                        <CiCalendarDate style={iconStyle} /> Order Placed On:{" "}
                        <span style={spanStyle}>{formattedDate}</span>
                    </p>{" "}
                    
                                        <p
                        style={{
                            ...styles.textStyles.paragraphStyles,
                            fontSize:!isLargerThan576 && "12px",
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
                <p className="text-[#7e829b] p-4">Items that have not been shipped can be cancelled here</p>
                <OrderItems title="Ordered Items" w="100%" productsList={orderList} orderStatus={orderStatus}/>
            </OrderDetailsContainer>
        </>
    );
};

export default OrderDetails;
