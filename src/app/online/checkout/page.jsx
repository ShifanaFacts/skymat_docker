"use client";
import React, { useEffect, useState } from "react";
import styles from "@/styles/styles";
import { useMediaQuery, Text, Box, Button } from "@chakra-ui/react";
import styled from "styled-components";
import CardOverViewCheckout from "@/sections/CardOverViewCheckout";
import CartItemsCheckout from "@/sections/CartItemsCheckout";
import CheckoutAddress from "@/sections/CheckoutAddress";
import CheckoutPaymentTypes from "@/sections/CheckoutPaymentTypes";
import OrderPlaced from "@/sections/OrderPlaced";
import CartTop from "@/components/common/CartTop";
import axios from "axios";
import { useCartContext } from "@/contexts/CartContext";
import LoadingSpinner from "@/components/animated/Spinner";
import { useUserContext } from "@/contexts/UserContext";
//styledComponent
const CheckoutCard = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
`;
// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Checkout = () => {
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [triggerRefresh, setTriggerRefresh] = useState(0);
  const [orderPlacedStatus, setOrderPlacedStatus] = useState(false);
  const [orderPlacedDetails, setOrderPlacedDetails] = useState([]);
  const [theOrderedProductList, setTheOrderedProductList] = useState([]);
  const [theOrderedAddressList, setTheOrderedAddressList] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState(null); //payment method is choosed or not
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  // context
  const { cartCount, updateCartCount } = useCartContext();
  const { isLoggedIn, userId } = useUserContext();

  useEffect(() => {
    getCartDetails();
  }, [triggerRefresh, userId]);

  // functions

  const refreshPage = () => {
    setTriggerRefresh((prev) => prev + 1);
  };
  // product details
  const getCartDetails = async () => {
    setLoading(true);
    if (userId) {
      try {
        const productsList = await axios.post(
          feAPI_opensection,
          {
            containerId: ["GetCartDetails"],
            customerID: userId,
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (productsList?.data?.[0]?.data?.cartItems) {
          const productsData = productsList?.data?.[0]?.data?.cartItems;
          setProductsList(productsData);
          updateCartCount(productsData?.length);
          setLoading(false);
        }
      } catch (err) {
        setLoading(false);
        console.error("Error fetching products list: ", err);
      }
    } else {
      setLoading(false);
    }
  };
  //
  useEffect(() => {
    const theCheckoutItem = orderPlacedDetails?.data?.[0]?.data?.checkoutcart;
    setTheOrderedProductList(theCheckoutItem?.Table1);
    setTheOrderedAddressList(theCheckoutItem?.Table2[0]);
  }, [orderPlacedStatus]);

  return (
    <>
      {loading && <LoadingSpinner />}
      {orderPlacedStatus ? (
        <OrderPlaced
          theOrderedProductList={theOrderedProductList}
          theOrderedAddressList={theOrderedAddressList}
        />
      ) : (
        <styles.styledElements.FlexContainer
          p={isLargerThan576 ? styles.paddings.large : styles.paddings.small}
          fldir="column"
          bgc={styles.colors.white[200]}
        >
          {/* <CartTop/> */}
          <styles.styledElements.FlexContainer
            jc="space-between"
            fldir={isLargerThan576 ? "row" : "column"}
            gap="20px"
            p={isLargerThan576 && "2rem 6rem"}
            shadow={styles.shadows.primary}
          >
            <CheckoutCard>
              <CheckoutAddress refreshPage={refreshPage} />

              <CartItemsCheckout
                refreshPage={refreshPage}
                productsList={productsList}
              />
              <CheckoutPaymentTypes
                refreshPage={refreshPage}
                setPaymentMethod={setPaymentMethod}
                paymentMethod={paymentMethod}
              />
            </CheckoutCard>
            <CardOverViewCheckout
              refreshPage={refreshPage}
              paymentMethod={paymentMethod}
              setOrderPlacedStatus={setOrderPlacedStatus}
              setOrderPlacedDetails={setOrderPlacedDetails}
            />
          </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>
      )}
    </>
  );
};

export default Checkout;
