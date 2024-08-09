"use client";
import React from "react";
import OrdersCard from "@/components/common/OrdersCard";
import styles from "@/styles/styles";
import styled from "styled-components";
import { FaRegCalendarAlt } from "react-icons/fa";

const MyOrders = () => {
  return (
    <styles.styledElements.FlexContainer fldir="column">
    <h2 style={styles.textStyles.headingStyles}>Order History</h2>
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
        height="400px"
        style={{ overflowY: "scroll" }}
      >
        <OrdersCard />
        <OrdersCard />
        <OrdersCard />
        <OrdersCard />
        <OrdersCard />
        <OrdersCard />
        <OrdersCard />
        <OrdersCard />
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default MyOrders;
