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
  const [displayProducts, setDisplayProducts] = useState([]);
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
  } = useUserContext();
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");
  const pathname = usePathname();
  const pageType = pathname.split("/").pop();
  const isCart = pageType === "cart";
  const isRequest = pageType === "request";
  useEffect(() => {
    if (hasToken) {
      getRequestDetails();
    } else {
      const guestCart = JSON.parse(localStorage.getItem("guest_cart"));
      const requestItems = guestCart?.filter(
        (items) => items.productOnRequest == true
      );
      getGuestRequestDetails(requestItems || []);
    }
  }, [isRequest, itemQuantityChange]);
  //
  const refreshPage = () => {
    setTriggerRefresh((prev) => prev + 1);
  };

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

        setRequestedProducts(requestedProducts || []);
        setProducts(cartProducts || []);
        updateRequestCount(requestedProducts?.length);
        updateCartCount(cartProducts?.length);
        setQuantityRerender((prev) => !prev);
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
            STKPRICE_PRICE: sameProduct?.STKPRICE_PRICE
              ? sameProduct?.STKPRICE_PRICE
              : product?.STKPRICE_PRICE || 0,
          };
        });
        setRequestedProducts(guestAndUserRequest || []);
        updateRequestCount(guestAndUserRequest?.length);
        setQuantityRerender((prev) => !prev);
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
          console.log(response, "response");
          setDisplayProducts([]);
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
          <div className="flex flex-col gap-3">
            <div className="md:w-full">
              <CartItems
                refreshPage={refreshPage}
                title="Items To be Requested"
                quantityRerender={quantityRerender}
                setItemQuantityChange={setItemQuantityChange}
                itemQuantityChange={itemQuantityChange}
                setDisplayProducts={setDisplayProducts}
                displayProducts={displayProducts}
              />
            </div>
            {requestCount && (
              <button
                onClick={() => requestTheItems()}
                className="bg-gradient-to-br from-[#38a1db] to-violet-500 text-white font-semibold px-6 py-3 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out"
              >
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
