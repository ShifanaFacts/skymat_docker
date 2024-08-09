"use client";
import React from "react";
import styles from "@/styles/styles";
import CartProductCard from "@/components/common/CartProductCard";
import { useMediaQuery } from "@chakra-ui/react";
import { useCartContext } from '@/contexts/CartContext';

const CartItems = ({ productsList }) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  // context 
  const { cartCount, updateCartCount } = useCartContext();

  return (
    <styles.styledElements.FlexContainer
      shadow={styles.shadows.primary}
      fldir="column"
      width={isLargerThan576 ? "80%" : "100%"}
      p={isLargerThan576 ? styles.paddings.medium : styles.paddings.small}
      overflow="hidden"
      br={styles.radius.small}
    >
      <h2 style={styles.textStyles.subHeadingStyles}>Cart Items ({cartCount})</h2>

      {/* Cart item list */}
      <styles.styledElements.FlexContainer fldir="column" gap="20px">
        {productsList?.map((item, index) => {
          return (
            <CartProductCard
              key={index}
              imageUrl="/assets/images/product/product2.jpg"
              title={item.SCLS_STOCK_DESC}
              description={item.SCLS_STOCK_DESC}
              price={item.SCLS_RATE}
            />
          );
        })}
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default CartItems;
