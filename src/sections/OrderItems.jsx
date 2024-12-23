"use client";
import React, { useState } from "react";
import styles from "@/styles/styles";
import CartProductCard from "@/components/common/CartProductCard";
import { useMediaQuery } from "@chakra-ui/react";

const OrderItems = ({ productsList, refreshPage, title = "Order Items", w = "80%", orderStatus }) => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
    // context 

    return (
        <styles.styledElements.FlexContainer
            shadow={styles.shadows.primary}
            fldir="column"
            width={isLargerThan576 ? w : "100%"}
            p={isLargerThan576 ? styles.paddings.medium : styles.paddings.small}
            overflow="hidden"
            br={styles.radius.small}
        >
            <h2 style={styles.textStyles.subHeadingStyles}>{title} ({productsList?.length})</h2>

            {/* Cart item list */}
            <styles.styledElements.FlexContainer fldir="column" gap="20px">
                {productsList?.length === 0 && (<div style={{ display: "flex", justifyContent: "center", flexDirection: "column", alignItems: "center" }}>
                    <img src="/assets/icons/emptyCart.png" style={{ height: "200px", width: "250px" }} alt="empty" />
                    <p style={styles.textStyles.paragraphStyles}>Its empty here!</p>
                </div>)}
                {productsList?.length > 0 && productsList?.map((item, index) => {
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
