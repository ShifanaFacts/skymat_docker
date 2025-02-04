"use client";
import React, { useEffect, useState } from "react";
import styles from "@/styles/styles";
import CartProductCard from "@/components/common/CartProductCard";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import { useUserContext } from "@/contexts/UserContext";

const OrderItems = ({
  orderid,
  productsList,
  refreshPage,
  title = "Order Items",
  w = "80%",
  orderStatus,
  productCancelled,
}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [cancelStatus, setCancelStatus] = useState(false);

  const { userId } = useUserContext();
  useEffect(() => {
    setCancelStatus(productCancelled);
  }, [productCancelled]);

  const handleReturnItem = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please Login to Continue");
        return;
      }

      const response = await axios.post(
        "/api/secure_gate",
        {
          containerId: ["handleProductReturn"],
          customerID: userId,
          OrderId: orderid,
          productId: "",
        },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            "Content-Type": "application/json",
          },
        }
      );

      if (response?.data?.[0]?.data) {
        alert("Product Return Requested Successfully");
        setCancelStatus(true);
      }
    } catch (err) {
      alert("Something went wrong");
    }
  };

  return (
    <styles.styledElements.FlexContainer
      shadow={styles.shadows.primary}
      fldir="column"
      width={isLargerThan576 ? w : "100%"}
      p={isLargerThan576 ? styles.paddings.medium : styles.paddings.small}
      overflow="hidden"
      br={styles.radius.small}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2 style={styles.textStyles.subHeadingStyles}>
          {title} ({productsList?.length})
        </h2>

        {orderStatus == "10" && (
          <button
            onClick={handleReturnItem}
            disabled={cancelStatus}
            style={{
              background: "#F44336",
              color: "white",
              opacity: cancelStatus && 0.5,
              padding: "10px 20px",
              borderRadius: "5px",
              cursor: "pointer",
              outline: "none",
              border: "none",
              transition: "background 0.3s ease-in-out",
              "&:hover": {
                background: "#D32F2F",
              },
              width: "150px",
              alignSelf: "flex-end",
            }}
          >
            {cancelStatus ? "Cancelled" : "Cancel Order"}
          </button>
        )}
      </div>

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
              <CartProductCard
                key={index}
                productId={item.SALDET_STOCK_DOCNO}
                imageUrl={item.DED_FILE_NAME}
                title={item.SALDET_STOCK_DESC}
                description={item.SALDET_STOCK_DESC}
                orderQty={item.SALDET_QTY}
                rate={item.SALDET_RATE}
                productUnit={item.scls_unit_docno}
                refreshPage={refreshPage}
                showRemoveButton={false}
                orderStatus={orderStatus}
                orderId={item?.SALDET_DOCNO ?? ""}
              />
            );
          })}
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default OrderItems;
