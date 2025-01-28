"use client";
import React, { useState } from "react";
import styles from "@/styles/styles";
import CheckoutAddressCard from "./CheckoutAddressComponents/CheckoutAddressCard";


const CheckoutAddress = ({ title = "Shipping Address",IstheAddressValid,AddressSelected }) => {
  // context 

  return (
    <styles.styledElements.FlexContainer
     fldir="column"
    >
      <h2 style={styles.textStyles.subHeadingStyles}>{title}</h2>

      {/* Cart item list */}
      <styles.styledElements.FlexContainer fldir="column" gap="20px">
            <CheckoutAddressCard IstheAddressValid={IstheAddressValid} isAddressSelected={AddressSelected}/>
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default CheckoutAddress;
