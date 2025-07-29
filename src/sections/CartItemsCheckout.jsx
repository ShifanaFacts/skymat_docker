"use client";
import React, { useState } from "react";
import styles from "@/styles/styles";
import CheckoutProductCart from "@/components/common/CheckoutProductCart";
import { useMediaQuery } from "@chakra-ui/react";
import { useCartContext } from "@/contexts/CartContext";

const CartItemsCheckout = ({
  productsList,
  refreshPage,
  title = "Your Order",
  w = "80%",
  showRemoveButton,
  cartCountType,
}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  // context
  const { cartCount, updateCartCount } = useCartContext();

  return (
    <styles.styledElements.FlexContainer fldir="column">
      <h2 style={styles.textStyles.subHeadingStyles}>
        {title} ({cartCountType ?? cartCount})
      </h2>

      {/* Cart item list */}
      <styles.styledElements.FlexContainer fldir="column" gap="20px">
        {productsList?.length === 0 && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <img
              src="/assets/icons/emptyCart.png"
              style={{ height: "200px", width: "250px" }}
              alt="empty"
            />
            <p style={styles.textStyles.paragraphStyles}>Its empty here!</p>
          </div>
        )}
        {productsList?.length > 0 &&
          productsList?.map((item, index) => {
            return (
              <CheckoutProductCart
                key={index}
                productId={item.SCLS_STOCK_DOCNO}
                imageUrl={item?.DED_FILE_NAME}
                title={item.SCLS_STOCK_DESC}
                description={item.SCLS_STOCK_DESC}
                orderQty={item.SCLS_QTY}
                rate={item.SCLS_RATE}
                refreshPage={refreshPage}
                showRemoveButton={showRemoveButton}
                itemUnit={item.scls_unit_docno}
              />
            );
          })}
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default CartItemsCheckout;
