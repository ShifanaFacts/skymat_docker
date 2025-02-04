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
import { format } from "date-fns";
import DownloadPDFButton from "@/components/common/DownloadPDF";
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
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");
  // Assuming you fetch the order status from an API
  const [orderStatus, setOrderStatus] = useState("");
  const [orderList, setOrderList] = useState([]);
  const [formattedDate, setFormattedDate] = useState("");
  const [productCancelled,setProductCancelled] = useState(true);

  const { id } = useParams();
  // context
  const { userId } = useUserContext();

  useEffect(() => {
    if (id && userId) {
      getOrderDetails(id);
    }
  }, [id, userId]);

  const getOrderDetails = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "/api/secure_gate",
        {
          containerId: ["GetOrdersDetails"],
          customerID: userId,
          orderId: id,
        },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            "Content-Type": "application/json",
          },
        }
      );

      if (response) {
        const theData = response?.data?.[0]?.data?.webordersdetails;
        setOrderList(theData);
        if (theData?.[0]?.SALDET_DOCDATE) {
          const date = new Date(theData?.[0]?.SALDET_DOCDATE);
          const cancelStat = theData?.[0]?.SAL_DOCUMENT_STATUS_DOCNO;
          setProductCancelled(cancelStat?.toLowerCase() === 'cancelled' || false);
          setOrderStatus(theData?.[0]?.DOC_STATUS);
          const Dateformatted = format(date, "MMMM do, yyyy, h:mm a");
          setFormattedDate(Dateformatted);
        }
      }
    } catch (error) {
      console.error(error);
      return null;
    }
  };
  //
  const orderDetailsArray = [
    {
      id: 1,
      type: "Order ID",
      value: id,
      icon: <MdOutlineNumbers />,
      isDownload: false,
    },
    {
      id: 2,
      type: "Order Document",
      value: <DownloadPDFButton customer={userId} orderId={id} orderDetails={orderList} />,
      icon: <TiDocumentText />,
      isDownload: true,
    },
    {
      id: 3,
      type: "Order Placed On",
      value: formattedDate,
      icon: <CiCalendarDate style={iconStyle} />,
      isDownload: false,
    },
    {
      id: 4,
      type: "Estimated Delivery On",
      value: orderList?.[0]?.DELIVERY_DATE && format(orderList?.[0]?.DELIVERY_DATE,'MMMM do,yyyy'),
      icon: <CiCalendarDate style={iconStyle} />,
      isDownload: false,
    },
  ];

  return (
    <>
      <OrderDetailsContainer>
        <h2 style={styles.textStyles.headingStyles}>Order details</h2>
        <OrderStepper activeStep={orderStatus} />

        <div
          className="flex flex-col sm:flex-row flex-wrap gap-5 p-6  rounded-md justify-center items-start w-fit lg:w-full mb-6"
          style={{ boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px" }}
        >
          {orderDetailsArray.map((detail) => (
            <div
              key={detail?.id}
              className="flex items-center gap-2 font-medium text-base flex-row"
              style={{ fontSize: !isLargerThan768 ? "12px" : "inherit" }}
            >
              {detail.icon}
              <p> {detail.type} :</p>
              <span
                style={
                  detail?.isDownload
                    ? {
                        ...spanStyle,
                        textDecoration: "underline",
                        cursor: "pointer",
                      }
                    : spanStyle
                }
              >
                {detail.value}{" "}
              </span>
            </div>
          ))}
        </div>
        {/* <p className="text-[#7e829b] p-4">
          Items that have not been shipped can be cancelled here
        </p> */}
        <OrderItems
          title="Ordered Items"
          w="100%"
          productsList={orderList}
          orderStatus={orderStatus}
          orderid={id}
          productCancelled={productCancelled}
        />
      </OrderDetailsContainer>
    </>
  );
};

export default OrderDetails;
