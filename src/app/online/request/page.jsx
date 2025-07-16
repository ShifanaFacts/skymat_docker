"use client";
import React, {
  useEffect,
  useState,
  useLayoutEffect,
  Suspense,
  use,
} from "react";
import CartOverview from "@/sections/CartOverview";
import CartItems from "@/sections/CartItems";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import { useCartContext } from "@/contexts/CartContext";
import LoadingSpinner from "@/components/animated/Spinner";
import { useUserContext } from "@/contexts/UserContext";
import GradientCard from "@/components/common/NewProductsCard";
import { useSnackbar } from "notistack";
import { useRouter, usePathname } from "next/navigation";
import { motion } from "framer-motion";

const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Cart = () => {
  // const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [triggerRefresh, setTriggerRefresh] = useState(0);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [quantityRerender, setQuantityRerender] = useState(false);
  const [itemQuantityChange, setItemQuantityChange] = useState(false);
  const [changeInUnitsLoader, setChangeInUnitsLoader] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  //
  const {
    updateRequestCount,
    setGrandTotal,
    setRequestedProducts,
    productOnRequest,
    updateCartCount,
    cartCount,
    requestCount,
    setProducts,
  } = useCartContext();
  const {
    userId,
    setIsLoggedIn,
    isLoggedIn,
    setTriedLogin,
    hasToken,
    triedLogin,
    refreshPage,
  } = useUserContext();
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");
  const pathname = usePathname();
  const pageType = pathname.split("/").pop();
  const isCart = pageType === "cart";
  const isRequest = pageType === "request";
  useEffect(() => {
    if (isLoggedIn && hasToken) {
      getRequestDetails();
    } else {
      const guestCart = JSON.parse(localStorage.getItem("guest_cart"));
      const requestItems = guestCart?.filter(
        (items) => items.productOnRequest == true
      );
      getGuestRequestDetails(requestItems || []);
    }
  }, [
    pageType,
    itemQuantityChange,
    userId,
    refreshPage,
    requestCount,
    hasToken,
  ]);
  //

  const getRequestDetails = async () => {
    if (hasToken && userId) {
      setLoading(true);
      try {
        const token = localStorage.getItem("token");

        const { data } = await axios.post(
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
        const requestedProducts = data?.[0]?.data?.cartItems?.Table2;
        const cartProducts = data?.[0]?.data?.cartItems?.Table;
        setProducts(cartProducts || []);
        if (requestedProducts) {
          setRequestedProducts(requestedProducts || []);
          updateRequestCount(requestedProducts?.length);
          updateCartCount(cartProducts?.length);
          setQuantityRerender((prev) => !prev);
          // setGrandTotal(cartOverview?.[0]?.CART_TOTAL);
          const lastProductDetails =
            requestedProducts[requestedProducts?.length - 1];
          sessionStorage.setItem(
            "scroll-to-product",
            lastProductDetails?.STKMST_DOCNO
          );
        }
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

  // functions handle guestrequest before loggin
  const getGuestRequestDetails = async (ProductArray) => {
    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["getGuestCart"],
        productData: ProductArray,
      });

      if (response) {
        setLoading(false);

        const theData = response?.data?.[0]?.data?.guestCart;
        if (theData) {
          const theRequestedData = theData?.filter(
            (items) => items.productOnRequest === 1
          );
          setRequestedProducts(theRequestedData || []);
          const grandTotal = theRequestedData?.reduce((total, item) => {
            const price = parseFloat(item.STKPRICE_PRICE) || 0;
            const quantity = parseInt(item.orderQuantity) || 0;
            return total + price * quantity;
          }, 0);
          updateRequestCount(theRequestedData?.length);
          setGrandTotal(grandTotal);
          setQuantityRerender((prev) => !prev);
          const lastProductDetails =
            theRequestedData[theRequestedData?.length - 1];
          sessionStorage.setItem(
            "scroll-to-product",
            lastProductDetails?.STKMST_DOCNO
          );
        }
      } else {
        setLoading(false);
      }
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };
  //  sent mail to  request products
  const requestTheItems = async () => {
    if (hasToken && userId) {
      try {
        const response = await axios.post("/api/open_gate", {
          containerId: ["ProductRequestMail"],
          customerId: userId,
        });
        if (response) {
          setRequestedProducts([]);
          updateRequestCount(0);
        }
        enqueueSnackbar("Request Send", {
          autoHideDuration: 4000,
          variant: "success",
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
        });
      } catch (error) {
        console.error("Error sending request:", error);
        // Handle error (optional)
      }
    } else {
      setTriedLogin(true);
    }
  };

  return (
    <Suspense fallback={<LoadingSpinner />}>
      {requestCount < 0 ? (
        <LoadingSpinner />
      ) : (
        <div className="flex flex-col bg-white p-3 lg:p-8">
          <div className="flex flex-col gap-3 justify-center items-center">
            <div className="md:w-full">
              <CartItems
                title="Items To be Requested"
                quantityRerender={quantityRerender}
                setItemQuantityChange={setItemQuantityChange}
                itemQuantityChange={itemQuantityChange}
                ProductEmptyText="No Items To Request!"
              />
            </div>
            {requestCount ? (
              <motion.button
                onClick={() => requestTheItems()}
                whileTap={{
                  scale: 0.9,
                  transition: { duration: 0.1, ease: "easeOut" },
                }}
                className="bg-gradient-to-br from-[#38a1db] to-violet-500 md:w-[20%] text-white font-semibold px-6 py-3 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 ease-in-out"
              >
                Request Items
              </motion.button>
            ) : (
              <div></div>
            )}
          </div>
        </div>
      )}
    </Suspense>
  );
};

export default Cart;
