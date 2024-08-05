"use client";
import React from "react";
import OrdersCard from "@/components/common/OrdersCard";
import styles from "@/styles/styles";
import styled from "styled-components";
import { FaRegCalendarAlt } from "react-icons/fa";

const MyOrders = () => {
  return (
    <styles.styledElements.FlexContainer
      fldir="column"
      gap="10px"
      shadow={styles.shadows.primary}
      p={styles.paddings.small}
      br={styles.radius.medium}
    >
      <styles.styledElements.FlexContainer
        ai="center"
        gap="10px"
        p={styles.paddings.small}
        br={styles.radius.small}
        width="100%"
        shadow={styles.shadows.primary}
        jc="center"
      >
        <span
          style={{
            ...styles.textStyles.cardHeadings,
            margin: 0,
            color: styles.colors.black[300],
          }}
        >
          Orders history
        </span>

        <FaRegCalendarAlt style={{...styles.iconStyle.cardIcons}} />
      </styles.styledElements.FlexContainer>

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
  );
};

export default MyOrders;
