"use client";
import React, { useEffect, useState } from "react";
import { useMediaQuery, Box, Button, Text } from "@chakra-ui/react";
import CardOverViewCheckout from "@/sections/CardOverViewCheckout";
import CartItemsCheckout from "@/sections/CartItemsCheckout";
import CheckoutAddress from "@/sections/CheckoutAddress";
import CheckoutPaymentTypes from "@/sections/CheckoutPaymentTypes";
import OrderPlaced from "@/sections/OrderPlaced";
import CartOrderedPopup from "@/components/common/CartOrderedPopup";
import LoadingSpinner from "@/components/animated/Spinner";
import axios from "axios";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";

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
  const [paymentMethod, setPaymentMethod] = useState(null); // payment method is chosen or not
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  // context
  const { cartCount, updateCartCount } = useCartContext();
  const {  userId } = useUserContext();
  const [cartIsEmptyPopUp, setCartIsEmptyPopUp] = useState(false);

  useEffect(() => {
    getCartDetails();
  }, [triggerRefresh, userId]);

  const refreshPage = () => {
    setTriggerRefresh((prev) => prev + 1);
  };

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
          updateCartCount(productsData?.length ?? 0);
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

  useEffect(() => {
    const theCheckoutItem = orderPlacedDetails?.data?.[0]?.data?.checkoutcart;
    setTheOrderedProductList(theCheckoutItem?.Table1);
    setTheOrderedAddressList(theCheckoutItem?.Table2[0]);
  }, [orderPlacedStatus]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (
        theOrderedProductList === undefined ||
        theOrderedProductList === null
      ) {
        if (cartCount === 0) {
          setCartIsEmptyPopUp(true);
        }
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [theOrderedProductList, cartCount]);

  return (
    <>
      {loading && <LoadingSpinner />}
      {orderPlacedStatus === false && cartCount > 0 ? (
        <div className={`flex flex-col ${isLargerThan576 ? "p-8" : "p-4"} bg-white shadow-lg m-8 `}>
          <div className={`${isLargerThan576 && "px-14" }`}>

          <div className={`flex ${isLargerThan576 ? "flex-row" : "flex-col"} gap-4`}>
            <div className={`flex flex-col gap-4 w-full ${isLargerThan576 ? "w-9/12" : "w-full"}`}>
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
            </div>
            <div className={`flex flex-col w-full ${isLargerThan576 ? "w-3/12" : "w-full"}`}>
              <CardOverViewCheckout
                refreshPage={refreshPage}
                paymentMethod={paymentMethod}
                setOrderPlacedStatus={setOrderPlacedStatus}
                setOrderPlacedDetails={setOrderPlacedDetails}
              />
            </div>
          </div>
          </div>
        </div>
      ) : (
        <OrderPlaced
          theOrderedProductList={theOrderedProductList}
          theOrderedAddressList={theOrderedAddressList}
        />
      )}
      {/* ------------popup--------------- */}
      {cartIsEmptyPopUp && (
        <CartOrderedPopup setCartIsEmptyPopUp={setCartIsEmptyPopUp} />
      )}
    </>
  );
};

export default Checkout;
