"use client";
import React from "react";
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";
import UserCard from "../../../components/common/UserCard";
import MyOrders from '@/sections/MyOrders';
import styled from "styled-components";

const UserProfile = () => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  return (
    <styles.styledElements.FlexContainer gap="20px" fldir={isLargerThan576 ? "row" : "column"} jc={isLargerThan576 ? "space-between" : "center"} p={isLargerThan576 ? styles.paddings.large : styles.paddings.medium}>
      <UserCard />
      <MyOrders />
    </styles.styledElements.FlexContainer>
  );
};

export default UserProfile;
