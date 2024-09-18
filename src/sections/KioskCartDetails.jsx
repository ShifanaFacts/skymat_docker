"use client";
import React, { useState } from "react";
import styles from "@/styles/styles";
import CartProductCard from "@/components/common/CartProductCard";
import { useMediaQuery } from "@chakra-ui/react";
import { useCartContext } from '@/contexts/CartContext';

// 
const KioskCart = ({ productsList, refreshPage, title = "Cart Items", w = "80%" }) => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
    // context 
    const { cartCount, updateCartCount } = useCartContext();

    return (
        <div className={` shadow-lg flex flex-col p-5 md:p-10
         overflow-hidden rounded-[styles.radius.small] bg-[#ffffff80] `}
       
        >
            <h2 style={{ ...styles.textStyles.subHeadingStyles, color: "#000" }}>{title} ({cartCount})</h2>

            {/* Cart item list */}
            <div className=" flex flex-col gap-3 rounded-md " >
                {productsList?.length === 0 && (<div style={{ display: "flex", justifyContent: "center", flexDirection: "column", alignItems: "center" }}>
                    <img src="/assets/icons/emptyCart.png" style={{ height: "200px", width: "250px" }} alt=""/>
                    <p style={styles.textStyles.paragraphStyles}>Its empty here!</p>
                </div>)}
                {productsList?.length > 0 && productsList?.map((item, index) => {
                    return (
                        <CartProductCard
                            key={index}
                            productId={item.SCLS_STOCK_DOCNO}
                            imageUrl={`https://skymat.cloudtb.online/FactsERP_ProductImages/${item?.DED_FILE_NAME}`}
                            title={item.SCLS_STOCK_DESC}
                            description={item.SCLS_STOCK_DESC}
                            orderQty={item.SCLS_QTY}
                            rate={item.SCLS_RATE}
                            refreshPage={refreshPage}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default KioskCart;
