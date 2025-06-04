"use client";
import React, { useState } from "react";
import styles from "@/styles/styles";
import CartProductCard from "@/components/common/CartProductCard";
import { useMediaQuery } from "@chakra-ui/react";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";

const CartItems = ({
  refreshPage,
  title = "Cart Items",
  w = "80%",
  showRemoveButton,
}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  // context
  const { cartCount, updateCartCount, products } = useCartContext();
  const { isLoggedIn } = useUserContext();
  const router = useRouter();
  console.log(products, "products");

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
      <h2
        style={{ ...styles.textStyles.subHeadingStyles, alignItems: "center" }}
      >
        {title} ({cartCount}) |{" "}
        <span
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
        {products?.length === 0 && (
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
        {products?.length > 0 &&
          products?.map((item, index) => {
            return (
              <CartProductCard
                key={index}
                itemIndex={index}
                // productId={item?.SCLS_STOCK_DOCNO}
                productId={item?.STKMST_DOCNO || item?.SCLS_STOCK_DOCNO}
                imageUrl={item?.DED_FILE_NAME}
                title={isLoggedIn ? item.SCLS_STOCK_DESC : item.STKMST_DESC}
                description={
                  isLoggedIn ? item.SCLS_STOCK_DESC : item.STKMST_DESC
                }
                orderQty={isLoggedIn ? item.SCLS_QTY : item.orderQuantity}
                rate={item.SCLS_RATE || item.STKPRICE_PRICE}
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
