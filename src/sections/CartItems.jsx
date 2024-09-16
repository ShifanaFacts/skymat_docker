"use client";
import React, { useState } from "react";
import styles from "@/styles/styles";
import CartProductCard from "@/components/common/CartProductCard";
import { useMediaQuery } from "@chakra-ui/react";
import { useCartContext } from '@/contexts/CartContext';

const CartItems = ({ productsList, refreshPage, title = "Cart Items", w = "80%",showRemoveButton }) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  // context 
  const { cartCount, updateCartCount } = useCartContext();

  return (
    <styles.styledElements.FlexContainer
      shadow={styles.shadows.primary}
      fldir="column"
      width={isLargerThan576 ? w : "100%"}
      p={isLargerThan576 ? styles.paddings.medium : styles.paddings.small}
      overflow="hidden"
      br={styles.radius.small}
    >
      <h2 style={styles.textStyles.subHeadingStyles}>{title} ({cartCount})</h2>

      {/* Cart item list */}
      <styles.styledElements.FlexContainer fldir="column" gap="20px">
        {productsList?.length === 0 && (<div style={{ display: "flex", justifyContent: "center", flexDirection: "column", alignItems: "center" }}>
          <img src="/assets/icons/emptyCart.png" style={{ height: "200px", width: "250px" }} alt=""/>
          <p style={styles.textStyles.paragraphStyles}>Its empty here!</p>
        </div>)}
        {productsList?.length > 0 && productsList?.map((item, index) => {
          return (
            <CartProductCard
              key={index}
              productId={item.SCLS_STOCK_DOCNO}
              imageUrl={`http://www.s1020922821.onlinehome.us/FactsERP_ProductImages/TRITOSIL_GP.png`}
              title={item.SCLS_STOCK_DESC}
              description={item.SCLS_STOCK_DESC}
              orderQty={item.SCLS_QTY}
              rate={item.SCLS_RATE}
              refreshPage={refreshPage}
              showRemoveButton={showRemoveButton}
            />
          );
        })}
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default CartItems;
