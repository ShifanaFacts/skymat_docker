"use client";
import React, { useState } from "react";
import styles from "@/styles/styles";
import CartProductCard from "@/components/common/CartProductCard";
import { useMediaQuery } from "@chakra-ui/react";
import { useCartContext } from "@/contexts/CartContext";
import { useRouter } from "next/navigation";

const CartItems = ({
  productsList,
  refreshPage,
  title = "Cart Items",
  w = "80%",
  showRemoveButton,
}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  // context
  const { cartCount, updateCartCount } = useCartContext();
  const router = useRouter();
  return (
    <styles.styledElements.FlexContainer
      shadow={styles.shadows.primary}
      fldir="column"
      width="100%"
      p={isLargerThan576 ? styles.paddings.medium : styles.paddings.small}
      overflow="hidden"
      height="100%"
      br={styles.radius.small}
    >
      <h2 style={{...styles.textStyles.subHeadingStyles,alignItems:"center"}}>
        {title} ({cartCount}) | <span
              onClick={() => router.push("/online/user-profile")}
              style={{
                cursor: "pointer",
                background: "#4f65ae",
                padding: "5px 10px",
                borderRadius: "3px",
                color: "#fff",
                fontSize: "11px",
              }}
            >
             View order history
            </span>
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
            <p className="font-normal text-sm">
              Your shopping cart looks empty!{" "}
            </p>
           
          </div>
        )}
        {productsList?.length > 0 &&
          productsList?.map((item, index) => {
            return (
              <CartProductCard
                key={index}
                productId={item.SCLS_STOCK_DOCNO}
                imageUrl={item?.DED_FILE_NAME}
                title={item.SCLS_STOCK_DESC}
                description={item.SCLS_STOCK_DESC}
                orderQty={item.SCLS_QTY}
                rate={item.SCLS_RATE}
                productUnit={item.scls_unit_docno}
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
