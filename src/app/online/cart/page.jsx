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
  const [quantityRerender, setQuantityRerender] = useState(false);
  const [quantityPrice, setQuantityPrice] = useState("");
  const [itemQuantityChange, setItemQuantityChange] = useState(false);
  const [changeInUnitsLoader, setChangeInUnitsLoader] = useState(false);

  const {
    updateCartCount,
    setGrandTotal,
    cartCount,
    setProducts,
    updateRequestCount,
    setRequestedProducts,
    products,
    refreshPage,
    setDeliveryCharge,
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
  useEffect(() => {
    if (isLoggedIn && hasToken) {
      getCartDetails();
    } else {
      const guestCart = JSON.parse(localStorage.getItem("guest_cart"));
      const cartItems = guestCart?.filter(
        (items) => items.productOnRequest === false
      );
      guestCartDetails(cartItems || []);
    }
  }, [pageType, itemQuantityChange, userId, refreshPage, cartCount]);
  //

  const getCartDetails = async () => {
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
        if (data) {
          const productsData = data?.[0]?.data?.cartItems?.Table;
          const cartOverview = data?.[0]?.data?.cartItems?.Table1;
          const requestProducts = data?.[0]?.data?.cartItems?.Table2;
          setProducts(productsData || []);
          setRequestedProducts(requestProducts || []);
          updateCartCount(productsData?.length);
          updateRequestCount(requestProducts?.length);
          setGrandTotal(cartOverview?.[0]?.CART_TOTAL);
          setDeliveryCharge(cartOverview?.[0]?.DELIVERY_CHARGE || 0);
          setQuantityRerender((prev) => !prev);
          const lastProductDetails = productsData[productsData?.length - 1];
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

  // functions handle cart before loggin
  const guestCartDetails = async (ProductArray, userId = "") => {
    const productIds = ProductArray?.map((item) => item.productCode) || [];
    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["getGuestCart"],
        productData: ProductArray,
      });

      if (response) {
        setLoading(false);
        console.log(response, "response");
        const theData = response?.data?.[0]?.data?.guestCart?.Table;
        const deliveryCharge =
          response?.data?.[0]?.data?.guestCart?.Table1?.[0];
        const cartData = theData?.filter(
          (items) => items.productOnRequest === 0
        );
        setProducts(cartData || []);
        if (cartData) {
          const grandTotal = cartData?.reduce((total, item) => {
            const price = parseFloat(item.STKPRICE_PRICE) || 0;
            const quantity = parseInt(item.orderQuantity) || 0;
            return total + price * quantity;
          }, 0);

          updateCartCount(cartData?.length);
          setGrandTotal(grandTotal);
          setDeliveryCharge(deliveryCharge?.DELIVERY_CHARGE);
          setQuantityRerender((prev) => !prev);
          const lastProductDetails = cartData[cartData?.length - 1];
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
  return (
    <Suspense fallback={<LoadingSpinner />}>
      {cartCount < 0 ? (
        <LoadingSpinner />
      ) : (
        <div className="flex flex-col bg-white p-3 lg:p-8">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="md:w-9/12">
              <CartItems
                quantityRerender={quantityRerender}
                setItemQuantityChange={setItemQuantityChange}
                itemQuantityChange={itemQuantityChange}
                ProductEmptyText=" Your shopping cart looks empty!"
              />
            </div>
            <div className="md:w-5/12">
              <CartOverview />
            </div>
          </div>
          {/* <p style={{
            fontSize:isLargerThan480?"22px":"18px",
            fontWeight:isLargerThan480?"600":"500",
            margin:isLargerThan480?"20px 0px":"15px 0px"
            }}>
            Most purchased products
          </p> */}
          {/* <GradientCard /> */}
        </div>
      )}
    </Suspense>
  );
};

export default Cart;
