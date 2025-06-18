"use client";
import React, { useEffect, useState } from "react";
import styles from "@/styles/styles";
import CartProductCard from "@/components/common/CartProductCard";
import { useMediaQuery } from "@chakra-ui/react";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import { useRouter, usePathname } from "next/navigation";

const CartItems = ({
  refreshPage,
  title = "Cart Items",
  w = "80%",
  showRemoveButton,
  quantityRerender,
  itemQuantityChange,
  setItemQuantityChange,
  setDisplayProducts,
  displayProducts,
}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  // context
  const {
    cartCount,
    updateCartCount,
    products,
    requestCount,
    requestedProducts,
  } = useCartContext();
  const { isLoggedIn } = useUserContext();
  const router = useRouter();
  const pathname = usePathname();
  const pageType = pathname.split("/").pop();
  const isCart = pageType === "cart";
  const isRequest = pageType === "request";

  useEffect(() => {
    setDisplayProducts(
      isCart ? products : isRequest ? requestedProducts : null
    );
  }, [quantityRerender]);
  console.log(displayProducts, "displayProducts");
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
        {title} ({isCart ? cartCount : isRequest ? requestCount : null})|
        {isCart && (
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
        )}
      </h2>

      {/* Cart item list */}
      <styles.styledElements.FlexContainer fldir="column" gap="20px">
        {displayProducts?.length === 0 && (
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
        {displayProducts?.length > 0 &&
          displayProducts?.map((item, index) => {
            return (
              <CartProductCard
                key={index}
                itemIndex={index}
                productId={
                  isLoggedIn
                    ? isCart
                      ? item?.scls_stock_docno || item?.SCLS_STOCK_DOCNO
                      : item?.PRQST_STOCK_DOCNO
                    : item?.STKMST_DOCNO
                }
                imageUrl={item?.DED_FILE_NAME}
                title={
                  isLoggedIn
                    ? isCart
                      ? item.SCLS_STOCK_DESC || item.scls_stock_desc
                      : item.PRQST_STOCK_DESC
                    : item.STKMST_DESC
                }
                description={
                  isLoggedIn
                    ? isCart
                      ? item.SCLS_STOCK_DESC || item.scls_stock_desc
                      : item.PRQST_STOCK_DESC
                    : item.STKMST_DESC
                }
                orderQty={
                  isLoggedIn
                    ? isCart
                      ? item.SCLS_QTY || item.scls_qty
                      : item.PRQST_QTY
                    : item.orderQuantity
                }
                rate={
                  isLoggedIn
                    ? isCart
                      ? item.SCLS_RATE || item.scls_rate
                      : item.PRQST_RATE
                    : item.STKPRICE_PRICE
                }
                productUnit={item.scls_unit_docno || item?.PRQST_UNIT_DOCNO}
                refreshPage={refreshPage}
                showRemoveButton={showRemoveButton}
                prc={item.prc}
                itemUniqueId={item.SCLS_NEW_ID || item.PRQST_NEW_ID}
                itemQuantityChange={itemQuantityChange}
                setItemQuantityChange={setItemQuantityChange}
                setDisplayProducts={setDisplayProducts}
                displayProducts={displayProducts}
              />
            );
          })}
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default CartItems;
