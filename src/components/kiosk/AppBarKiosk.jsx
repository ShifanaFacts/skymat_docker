"use client";
import React,{useEffect} from "react";
import { TiShoppingCart } from "react-icons/ti";
import { FaRegUserCircle } from "react-icons/fa";
import { IoHome } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useCartContext } from "@/contexts/CartContext";
import { useSnackbar } from "notistack";
// styles
import styles from "@/styles/styles";
import { position, useMediaQuery } from "@chakra-ui/react";
import Search from "@/components/kiosk/Search";
import Link from "next/link";
import axios from "axios";
import { useUserContext } from "@/contexts/UserContext";

const AppBarStyle = {
  zIndex: 100,
  position: "sticky",
  top: 0,
  background: "rgb(29,215,245)",
  background:
    "linear-gradient(142deg, rgba(29,215,245,1) 0%, rgba(151,59,235,1) 66%, rgba(83,81,255,0.9837184873949579) 100%)",
};

const Appbar = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

  const router = useRouter();
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  //
  const { enqueueSnackbar } = useSnackbar();
  // context
  const { cartCount, updateCartCount } = useCartContext();
  const { userId } = useUserContext();
//
  const getCartDetails = async () => {
    if(userId){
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
          const productsData = productsList?.data?.[0]?.data?.cartItems;
          updateCartCount(productsData?.length ?? 0);
        }
      } catch (err) {
        console.error("Error fetching products list: ", err);
      } 
    }else{
        enqueueSnackbar("Please login again", {
          autoHideDuration: 3000,
          variant: "warning",
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
        });
      }
     
  };
  // 
useEffect(() => {
  const timeoutId = setTimeout(() => {
    getCartDetails();
  }, 100);

  return () => clearTimeout(timeoutId); 
}, [userId]);

  //
  return (
    <div
      style={AppBarStyle}
      className="universal-flex justify-between gap-3 py-2 px-2 md:py-[20px] md:px-[40px] text-white "
    >
      <div className="flex flex-row items-center gap-2 ">
        <IoMdArrowRoundBack
          className=" text-[50px] cursor-pointer "
          onClick={() => router.back()}
        />
        {isLargerThan576 && (
          <Link href="/kiosk/categories">
            <IoHome className=" text-[50px]  cursor-pointer" />
          </Link>
        )}
        <Search />
        {!isLargerThan576 && (
          <Link href="/kiosk/categories">
            <IoHome className=" text-[50px]  cursor-pointer" />
          </Link>
        )}
      </div>
      <div className="flex flex-row gap-4 justify-end items-center ">
        <p >Hi, Abhijith K Rajendran</p>
        <Link href="/kiosk/cart">
          {
            <div className="relative cursor-pointer">
              <TiShoppingCart
                style={{ fontSize: "42px", position: "relative" }}
              />

              <span className="absolute top-0 right-0  bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount && cartCount}
              </span>
            </div>
          }
        </Link>
      </div>
    </div>
  );
};

export default Appbar;
