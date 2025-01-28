"use client";
import React, { useEffect, useState } from "react";
import { useMediaQuery, Box, Button, Text } from "@chakra-ui/react";
import CardOverViewCheckout from "@/sections/CardOverViewCheckout";
import CartItemsCheckout from "@/sections/CartItemsCheckout";
import CheckoutAddress from "@/sections/CheckoutAddress";
import CheckoutPaymentTypes from "@/sections/CheckoutPaymentTypes";
import OrderPlaced from "@/sections/OrderPlaced";
import LoadingSpinner from "@/components/animated/Spinner";
import axios from "axios";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";

//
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
  const [theOrderNumber, setTheOrderNumber] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [addressValid, setAddressValid] = useState(false);
  const [isAddressSelected, setIsAddressSelected] = useState(false);

  // context
  const {
    cartCount,
    updateCartCount,
    cartSubTotal,
    tax,
    grandTotal,
  } = useCartContext();
  const { userId } = useUserContext();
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
        const token = localStorage.getItem("token");

        const productsList = await axios.post(
          "/api/secure_gate",
          {
            containerId: ["GetCartDetails"],
            customerID: userId,
          },
          {
            headers: {
              Authorization: token ? `Bearer ${token}` : "",
              "Content-Type": "application/json",
            },
          }
        );

        if (productsList?.data?.[0]?.data?.cartItems) {
          const productsData = productsList?.data?.[0]?.data?.cartItems?.Table;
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

  const IstheAddressValid = (isvalid) => {
    setAddressValid(isvalid);
  };

  const AddressSelected = (selected) => {
    setIsAddressSelected(selected);
  };
  useEffect(() => {
    const theCheckoutItem = orderPlacedDetails?.data?.[0]?.data?.checkoutcart;
    setTheOrderedProductList(theCheckoutItem?.Table1);
    setTheOrderedAddressList(theCheckoutItem?.Table2[0]);
    setTheOrderNumber(theCheckoutItem?.Table3[0]?.Order_Number);
  }, [orderPlacedStatus]);

  return (
    <>
      {loading && <LoadingSpinner />}
      {
        orderPlacedStatus === false && cartCount > 0 && (
          <div
            className={`flex flex-col ${
              isLargerThan576 ? "p-2" : "p-4"
            } bg-white shadow-lg ${isLargerThan576 && "m-8"}m-2 `}
          >
            <div className={`${isLargerThan576 && "px-4"}`}>
              <div
                className={`flex ${
                  isLargerThan576 ? "flex-row" : "flex-col"
                } gap-4`}
              >
                <div
                  className={`flex flex-col gap-4 ${
                    isLargerThan576 ? "w-8/12" : "w-full"
                  }`}
                >
                  <CheckoutAddress
                    AddressSelected={AddressSelected}
                    refreshPage={refreshPage}
                    IstheAddressValid={IstheAddressValid}
                  />
                  <CartItemsCheckout
                    refreshPage={refreshPage}
                    productsList={productsList}
                  />
                </div>
                <div
                  className={`flex flex-col  ${
                    isLargerThan576 ? "w-4/12" : "w-full"
                  }`}
                >
                  <CheckoutPaymentTypes
                    refreshPage={refreshPage}
                    setPaymentMethod={setPaymentMethod}
                    paymentMethod={paymentMethod}
                  />
                  <CardOverViewCheckout
                    refreshPage={refreshPage}
                    paymentMethod={paymentMethod}
                    setOrderPlacedStatus={setOrderPlacedStatus}
                    setOrderPlacedDetails={setOrderPlacedDetails}
                    addressValid={addressValid}
                    isAddressSelected={isAddressSelected}
                  />
                </div>
              </div>
            </div>
          </div>
        )
        // : (
        //   <OrderPlaced
        //     theOrderedProductList={theOrderedProductList}
        //     theOrderedAddressList={theOrderedAddressList}
        //     theOrderNumber={theOrderNumber}
        //   />
        // )
      }
    </>
  );
};

export default Checkout;
