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
  const [displayProducts, setDisplayProducts] = useState([]);
  //
  const {
    updateCartCount,
    setGrandTotal,
    cartCount,
    setProducts,
    updateRequestCount,
    setRequestedProducts,
    products,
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
    if (!isLoggedIn) {
      const guestCart = JSON.parse(localStorage.getItem("guest_cart"));
      const cartItems = guestCart?.filter(
        (items) => items.productOnRequest === false
      );
      guestCartDetails(cartItems || []);
    } else {
      getCartDetails();
    }
  }, [isCart, itemQuantityChange]);
  //
  const refreshPage = () => {
    setTriggerRefresh((prev) => prev + 1);
  };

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
        const productsData = data?.[0]?.data?.cartItems?.Table;

        const cartOverview = data?.[0]?.data?.cartItems?.Table1;
        const requestProducts = data?.[0]?.data?.cartItems?.Table2;
        setProducts(productsData || []);
        setRequestedProducts(requestProducts || []);
        updateCartCount(productsData?.length);
        updateRequestCount(requestProducts?.length);
        setGrandTotal(cartOverview?.[0]?.CART_TOTAL);
        setQuantityRerender((prev) => !prev);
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
        containerId: ["getProductDetails"],
        loginId: userId ?? "",
        productId: productIds,
      });

      if (response) {
        setLoading(false);
        const theData = response?.data?.[0]?.data?.productdetails?.Table;

        const getProductCategory = Object?.values(
          theData?.reduce((acc, item) => {
            const key = String(item?.STKMST_DOCNO).trim();
            if (!acc[key]) {
              acc[key] = item;
            }
            return acc;
          }, {})
        );

        const guestAndUserCart = getProductCategory?.map((product) => {
          const sameProduct = ProductArray?.find(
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

        setProducts(guestAndUserCart || []);

        const grandTotal = guestAndUserCart?.reduce((total, item) => {
          const price = parseFloat(item.STKPRICE_PRICE) || 0;
          const quantity = parseInt(item.orderQuantity) || 0;
          return total + price * quantity;
        }, 0);

        updateCartCount(guestAndUserCart?.length);
        setGrandTotal(grandTotal);
        setQuantityRerender((prev) => !prev);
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
                refreshPage={refreshPage}
                quantityRerender={quantityRerender}
                setItemQuantityChange={setItemQuantityChange}
                itemQuantityChange={itemQuantityChange}
                setDisplayProducts={setDisplayProducts}
                displayProducts={displayProducts}
              />
            </div>
            <div className="md:w-5/12">
              <CartOverview refreshPage={refreshPage} />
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
