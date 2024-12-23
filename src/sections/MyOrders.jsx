"use client";
import React, { useEffect, useState } from "react";
import OrdersCard from "@/components/common/OrdersCard";
import styles from "@/styles/styles";
import styled from "styled-components";
import { FaRegCalendarAlt } from "react-icons/fa";
import axios from "axios";
import { useUserContext } from "@/contexts/UserContext";
import { useMediaQuery, Select } from "@chakra-ui/react";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const MyOrders = () => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [ordersList, setOrdersList] = useState([]);
  const [loading, setLoading] = useState(false);
  // context
  const { isLoggedIn, userId } = useUserContext();

  useEffect(() => {
    getOrders();
  }, [userId]);

  // functions
  const getOrders = async () => {
    if (userId) {
      setLoading(true);
      try {
        const token = localStorage.getItem('token'); 

        const orders = await axios.post(
          '/api/secure_gate',
          {
            containerId: ["GetOrders"],
            customerID: userId,
          },
          {
            headers: {
              Authorization: token ? `Bearer ${token}` : '',
              "Content-Type": "application/json",
            },
          }
        );

        if (orders?.data?.[0]?.data?.weborders) {
          const theData = orders?.data?.[0]?.data?.weborders;
          setOrdersList(theData);
          setLoading(false);
        } else {
          setLoading(false);
          setOrdersList([]);
        }
      } catch (err) {
        console.error(err);
        alert("Failed to get orders. Please try again later.");
      }
    }
  };
  // order list on month
  const showOrderOnDay = [
    { id: 1, duration: "Last 3 months" },
    { id: 2, duration: "Last 6 months" },
    { id: 3, duration: "All" },
  ];
  return (
    <styles.styledElements.FlexContainer fldir="column">
      <div className="flex flex-row gap-3">
        <h2 style={styles.textStyles.headingStyles}>Order History</h2>

        {/* <Select
          cursor="pointer"
          width="10rem"
          mb="5px"
          focusBorderColor="none"
          borderRadius="0px"
        >
          {showOrderOnDay?.map((item, index) => (
            <option
              key={index}
              value="option1"
              cursor="pointer"
              borderRadius="0px"
            >
              {item?.duration}
            </option>
          ))}
        </Select> */}
      </div>
      <styles.styledElements.FlexContainer
        fldir="column"
        gap="10px"
        shadow={styles.shadows.primary}
        p={styles.paddings.small}
        br={styles.radius.medium}
      >
        
        <styles.styledElements.FlexContainer
          fldir="column"
          gap="10px"
          height={isLargerThan576 ? "400px" : "600px"}
          style={{ overflowY: "scroll" }}
        >
          {loading && (
          <div
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <p style={styles.textStyles.paragraphStyles}>Loading ...</p>
          </div>
        )}
          {!loading && ordersList?.length === 0 && (
            <div
              style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="/assets/icons/empty.svg"
                alt="empty"
                style={{
                  height: "200px",
                  marginBottom: "10px",
                }}
              />
              <p style={styles.textStyles.paragraphStyles}>Its empty here!</p>
            </div>
          )}
          {ordersList?.map((item, index) => {
            return <OrdersCard key={index} order={item} />;
          })}
        </styles.styledElements.FlexContainer>
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default MyOrders;
