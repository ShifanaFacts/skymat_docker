"use client";
import React, { useEffect, useState, useLayoutEffect, Suspense } from "react";
import CartOverview from "@/sections/CartOverview";
import CartItems from "@/sections/CartItems";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import { useCartContext } from "@/contexts/CartContext";
import LoadingSpinner from "@/components/animated/Spinner";
import { useUserContext } from "@/contexts/UserContext";
import GradientCard from "@/components/common/NewProductsCard";
import { useSnackbar } from "notistack";
import { redirect } from 'next/navigation';
import PaymentSuccessPopup from '@/components/common/PaymentSuccess/PaymentSuccess';

const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Cart = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [triggerRefresh, setTriggerRefresh] = useState(0);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(false);
  const [orderid, setOrderid] = useState(null);

  const { enqueueSnackbar } = useSnackbar();
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  const { updateCartCount, setGrandTotal, cartCount, setUserLogin } = useCartContext();
  const { userId, setIsLoggedIn, isLoggedIn } = useUserContext();
  
  const [uniqueToken, setUniqueToken] = useState(null);

  useEffect(() => {
    const token = localStorage?.getItem("token");
    if (token) {
      setUniqueToken(token);
      setIsLoggedIn(true);
    } else {
      redirect("/online");
    }
  }, []);

  useEffect(() => {
    if (paymentStatus === 'success') {
      setShowSuccessPopup(true);
    }
  }, [paymentStatus]);

  useEffect(() => {
    getCartDetails();
  }, [triggerRefresh, userId, isLoggedIn]);

  const refreshPage = () => {
    setTriggerRefresh((prev) => prev + 1);
  };

  const getCartDetails = async () => {
    if (uniqueToken) {
      setLoading(true);
      try {
        const { data } = await axios.post(
          feAPI_opensection,
          {
            containerId: ["GetCartDetails"],
            customerID: userId,
          },
          {
            headers: {
              "Content-Type": "application/json",
            }
          }
        );

        const productsData = data?.[0]?.data?.cartItems?.Table;
        const cartOverview = data?.[0]?.data?.cartItems?.Table1;

        setProducts(productsData);
        updateCartCount(productsData?.length);
        setGrandTotal(cartOverview?.[0]?.CART_TOTAL);
      } catch (err) {
        console.error("Error fetching products list: ", err);
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(false);
      setIsLoggedIn(false);
    }
  };

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <PaymentSuccessPopup
        isVisible={showSuccessPopup}
        onClose={() => {
          setShowSuccessPopup(false);
          redirect('/online/cart');
        }}
        orderId={orderid}
      />
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="flex flex-col bg-white p-5 lg:p-8">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="md:w-9/12">
              <CartItems refreshPage={refreshPage} productsList={products} />
            </div>
            <div className="md:w-3/12">
              <CartOverview refreshPage={refreshPage} />
            </div>
          </div>
          <p className="font-bold text-2xl tracking-wide pt-3">Recommended for you</p>
          <GradientCard />
        </div>
      )}
    </Suspense>
  );
};

export default Cart;
