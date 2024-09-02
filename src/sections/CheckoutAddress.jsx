"use client";
import React, { useState } from "react";
import styles from "@/styles/styles";
import CheckoutAddressCard from "./CheckoutAddressComponents/CheckoutAddressCard";
import { useMediaQuery } from "@chakra-ui/react";
import { useCartContext } from '@/contexts/CartContext';

const CheckoutAddress = ({ title = "Shipping Address" }) => {
  // context 

  return (
    <styles.styledElements.FlexContainer
     fldir="column"
    >
      <h2 style={styles.textStyles.subHeadingStyles}>{title}</h2>

      {/* Cart item list */}
      <styles.styledElements.FlexContainer fldir="column" gap="20px">
            <CheckoutAddressCard/>
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default CheckoutAddress;
