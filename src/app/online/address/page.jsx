"use client";
import React, { useEffect, useState } from "react";
import { useMediaQuery, Box, Button, Text } from "@chakra-ui/react";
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

const Address = () => {
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [triggerRefresh, setTriggerRefresh] = useState(0);
  const [orderPlacedStatus, setOrderPlacedStatus] = useState(false);
  const [orderPlacedDetails, setOrderPlacedDetails] = useState([]);
  const [theOrderedProductList, setTheOrderedProductList] = useState([]);
  const [theOrderedAddressList, setTheOrderedAddressList] = useState([]);
  const [theOrderNumber, setTheOrderNumber] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [addressSelected, setAddressSelected] = useState(false);

  // context
  const { cartCount, updateCartCount, cartSubTotal, tax, grandTotal } =
    useCartContext();
  const { userId } = useUserContext();
  const [cartIsEmptyPopUp, setCartIsEmptyPopUp] = useState(false);

  // useEffect(() => {
  //   getCartDetails();
  // }, [triggerRefresh, userId]);

  // const refreshPage = () => {
  //   setTriggerRefresh((prev) => prev + 1);
  // };

  // const getCartDetails = async () => {
  //   setLoading(true);
  //   if (userId) {
  //     try {
  //       const token = localStorage.getItem('token');

  //       const productsList = await axios.post(
  //         '/api/secure_gate',
  //         {
  //           containerId: ["GetCartDetails"],
  //           customerID: userId
  //         },
  //         {
  //           headers: {
  //             Authorization: token ? `Bearer ${token}` : '',
  //             "Content-Type": "application/json",
  //           },
  //         }
  //       );

  //       if (productsList?.data?.[0]?.data?.cartItems) {
  //         const productsData = productsList?.data?.[0]?.data?.cartItems?.Table;
  //         setProductsList(productsData);
  //         updateCartCount(productsData?.length ?? 0);
  //         setLoading(false);
  //       }
  //     } catch (err) {
  //       setLoading(false);
  //       console.error("Error fetching products list: ", err);
  //     }
  //   } else {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   const theCheckoutItem = orderPlacedDetails?.data?.[0]?.data?.checkoutcart;
  //   setTheOrderedProductList(theCheckoutItem?.Table1);
  //   setTheOrderedAddressList(theCheckoutItem?.Table2[0]);
  //   setTheOrderNumber(theCheckoutItem?.Table3[0]?.Order_Number);
  // }, [orderPlacedStatus]);

  const AddressSelected = (stat) => {
    setAddressSelected(stat);
  };

  const refreshPage = () => {
    window.location.reload();
  };

  return (
    <>
      {loading && <LoadingSpinner />}
      {orderPlacedStatus === false && cartCount > 0 && (
        <div
          className={`flex flex-col ${
            isLargerThan576 ? "p-8" : "p-4"
          } bg-white shadow-lg ${isLargerThan576 && "m-8"}m-2`}
        >
          <div className={`${isLargerThan576 && "px-4"} mb-8`}>
            <div
              className={`flex ${
                isLargerThan576 ? "flex-row" : "flex-col"
              } gap-4`}
            >
              <div
                className={`flex flex-col gap-4 ${
                  isLargerThan576 ? "w-full" : "w-full"
                }`}
              >
                <CheckoutAddress
                  refreshPage={refreshPage}
                  isAddressSelected={AddressSelected}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Address;
