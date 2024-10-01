"use client";
import React, { useEffect, useState } from "react";
import CartOverview from "@/sections/CartOverview";
import CartItems from "@/sections/CartItems";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import { useCartContext } from "@/contexts/CartContext";
import LoadingSpinner from "@/components/animated/Spinner";
import { useUserContext } from "@/contexts/UserContext";
import GradientCard from "@/components/common/NewProductsCard";
import { useSnackbar } from "notistack";
import { useLayoutEffect } from 'react';
import { redirect } from 'next/navigation';
// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Cart = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [triggerRefresh, setTriggerRefresh] = useState(0);

  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  // context
  const { updateCartCount, setGrandTotal, cartCount } =
    useCartContext();
  const { userId, setIsLoggedIn, setTriedLogin } = useUserContext();

  const { enqueueSnackbar } = useSnackbar();  
  
  const [uniqueToken, setUniqueToken] = useState(null);
  useEffect(()=>{
    setUniqueToken(localStorage?.getItem("token"));
  },[])
  // protected route
  useLayoutEffect(() => {
    const isAuth = localStorage?.getItem("token");
    if (!isAuth) {
      redirect("/online");
    }
  }, []);
  //
  useEffect(() => {
    getCartDetails();
  }, [triggerRefresh, userId]);

  // functions

  const refreshPage = () => {
    setTriggerRefresh((prev) => prev + 1);
  };
  const getCartDetails = async () => {
    // setTriedLogin(true);
    if (uniqueToken) {
      setIsLoggedIn(true);
      setLoading(true);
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
          const productsData = productsList?.data?.[0]?.data?.cartItems?.Table;
          const cartOverview = productsList?.data?.[0]?.data?.cartItems?.Table1;

          setProducts(productsData);
          updateCartCount(productsData?.length);
          setGrandTotal(cartOverview?.[0]?.CART_TOTAL);
          setLoading(false);
        }
      } catch (err) {
        setLoading(false);
        console.error("Error fetching products list: ", err);
      }
    } else {
    //   setLoading(false);
    //   setIsLoggedIn(false);
    }
  };

  return (
    <>
      {loading && <LoadingSpinner />}
      <div className="flex flex-col bg-white p-5  lg:p-8">
        {/* <CartTop/> */}
        <div className="flex flex-col md:flex-row gap-3">
        <div className="md:w-9/12" >
          <CartItems refreshPage={refreshPage} productsList={products} />
          </div>
          <div className="md:w-3/12 ">
          <CartOverview refreshPage={refreshPage} />
          </div>
          </div>
        <p className="font-bold text-2xl tracking-wide pt-3">
          Recommended for you
        </p>
        <GradientCard />
      </div>
    </>
  );
};

export default Cart;
