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
import { redirect } from "next/navigation";

const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Cart = () => {
  // const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [triggerRefresh, setTriggerRefresh] = useState(0);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  //
  const {
    updateRequestCount,
    setGrandTotal,
    setRequestedProducts,
    productOnRequest,
    setCartCount,
    cartCount,
    requestCount,
  } = useCartContext();
  const { userId, setIsLoggedIn, isLoggedIn, setTriedLogin, hasToken } =
    useUserContext();
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");

  // useEffect(() => {
  //   if (hasToken) {
  //     setIsLoggedIn(true);
  //   } else {
  //     redirect("/online");
  //   }
  // }, [hasToken]);
  //

  //

  // useEffect(() => {
  //   if (!hasToken && !isLoggedIn) {
  //     setGuestCartItems(JSON.parse(localStorage.getItem("guest_cart")) || "[]");
  //   }
  // }, [cartCount]);

  useEffect(() => {
    if (!isLoggedIn) {
      const guestCart = JSON.parse(localStorage.getItem("guest_cart"));
      const requestItems = guestCart?.filter(
        (items) => items.productOnRequest == 1
      );
      getGuestRequestDetails(requestItems || []);
    } else {
      getRequestDetails();
    }
  }, [triggerRefresh, userId, isLoggedIn]);
  //
  const refreshPage = () => {
    setTriggerRefresh((prev) => prev + 1);
  };

  const getRequestDetails = async () => {
    if (hasToken) {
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

        const productsData = data?.[0]?.data?.cartItems?.Table;
        const cartOverview = data?.[0]?.data?.cartItems?.Table1;

        setRequestedProducts(productsData || []);
        updateRequestCount(productsData?.length);
        // setGrandTotal(cartOverview?.[0]?.CART_TOTAL);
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

  // functions handle cart before loggin
  const getGuestRequestDetails = async (ProductArray, userId = "") => {
    const productIds = ProductArray?.map((item) => item.productCode) || [];

    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["getProductDetails"],
        loginId: userId ?? "",
        productId: productIds,
      });

      if (response) {
        setLoading(false);
        const theData = response?.data?.[0]?.data?.productdetails?.Table;
        const getProductCategory = Object.values(
          theData?.reduce((acc, item) => {
            const key = String(item?.STKMST_DOCNO).trim();
            if (!acc[key]) {
              acc[key] = item;
            }
            return acc;
          }, {})
        );

        const guestCart = JSON.parse(
          localStorage?.getItem("guest_cart") || "[]"
        );
        const guestAndUserRequest = getProductCategory?.map((product) => {
          const sameProduct = guestCart?.find(
            (item) => item.productCode === product.STKMST_DOCNO
          );
          return {
            ...product,
            orderQuantity: sameProduct?.orderQuantity || 0,
          };
        });
        setRequestedProducts(guestAndUserRequest || []);
        updateRequestCount(guestAndUserRequest?.length);
      } else {
        setLoading(false);
      }
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };
  return (
    <Suspense fallback={<LoadingSpinner />}>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="flex flex-col bg-white p-3 lg:p-8">
          <div className="flex flex-col gap-3">
            <div className="md:w-full">
              <CartItems refreshPage={refreshPage} title="Requested Items" />
            </div>
            {requestCount && (
              <button className="bg-gradient-to-br from-[#38a1db] to-violet-500 text-white font-semibold px-6 py-3 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out">
                Request Products
              </button>
            )}
          </div>
        </div>
      )}
    </Suspense>
  );
};

export default Cart;
