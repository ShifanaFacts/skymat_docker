"use client";
import React, { useEffect, useState } from "react";
import styles from "@/styles/styles";
import KioskCartOverView from "@/sections/KioskCartOverView";
import KioskCart from "@/sections/KioskCartDetails";
import AddressCart from "@/components/kiosk/AddressCart";
import CartTop from "@/components/common/CartTop";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import { useCartContext } from "@/contexts/CartContext";
import LoadingSpinner from "@/components/animated/Spinner";
import { useUserContext } from "@/contexts/UserContext";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Cart = () => {
  // const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [triggerRefresh, setTriggerRefresh] = useState(0);
  // context
  const { cartCount, updateCartCount, setGrandTotal, products, setProducts } =
    useCartContext();
  const { isLoggedIn, userId } = useUserContext();
  //
  console.log(products, "products");
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && userId) {
      getCartDetails();
    }
    updateCartCount(0);
  }, [triggerRefresh, userId]);

  // functions

  const refreshPage = () => {
    setTriggerRefresh((prev) => prev + 1);
  };

  const getCartDetails = async () => {
    if (userId) {
      setLoading(true);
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
          const cartOverview = productsList?.data?.[0]?.data?.cartItems?.Table1;
          setProducts(productsData);
          updateCartCount(productsData?.length ?? 0);
          setGrandTotal(cartOverview?.[0]?.CART_TOTAL);
          setLoading(false);
        }
      } catch (err) {
        setLoading(false);
        console.error("Error fetching products list: ", err);
      }
    }
  };
  //

  return (
    <>
      {/* {loading && <LoadingSpinner />} */}
      <div className="flex lg:flex-row px-5 w-full flex-col">
        {/* <CartTop/> */}
        <div className="flex justify-between flex-col lg:flex-row gap-[15px] w-full">
          <div className="flex flex-col gap-3 lg:w-8/12 ">
            <AddressCart />
            <KioskCart refreshPage={refreshPage} productsList={products} />
          </div>
          <div className="lg:w-4/12 lg:fixed  right-0 z-10">
            <KioskCartOverView refreshPage={refreshPage} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
