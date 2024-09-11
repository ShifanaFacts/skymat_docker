"use client";
import React from "react";
import { TiShoppingCart } from "react-icons/ti";
import { FaRegUserCircle } from "react-icons/fa";
import { IoHome } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useCartContext } from "@/contexts/CartContext";
// styles
import styles from "@/styles/styles";
import { position, useMediaQuery } from "@chakra-ui/react";
import Search from "@/components/kiosk/Search";
import Link from "next/link";

const AppBarStyle = {
  zIndex: 100,
  position: "sticky",
  top: 0,
  background: "rgb(29,215,245)",
  background:
    "linear-gradient(142deg, rgba(29,215,245,1) 0%, rgba(151,59,235,1) 66%, rgba(83,81,255,0.9837184873949579) 100%)",
};

const Appbar = () => {
  const router = useRouter();
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const { cartCount, updateCartCount } = useCartContext();
  return (
    <div
      style={AppBarStyle}
      className="universal-flex justify-between gap-3 py-2 px-2 md:py-[20px] md:px-[40px]"
    >
      <div className="flex flex-row items-center gap-2">
        <IoMdArrowRoundBack
          className="md:text-[62px] text-[50px] cursor-pointer "
          onClick={() => router.back()}
        />
        {isLargerThan576 && (<Link href="/kiosk/categories"><IoHome className="md:text-[62px] text-[50px]  cursor-pointer" /></Link> )}
        <Search />
        {!isLargerThan576 && (<Link href="/kiosk/categories"><IoHome className="md:text-[62px] text-[50px]  cursor-pointer" /></Link>)}
      </div>
      <div className="flex flex-row gap-4 justify-end items-center ">
        <p className="text-white">Hi, Abhijith K Rajendran</p>
        <Link href="/kiosk/cart">
        {  <div className="relative cursor-pointer">
            <TiShoppingCart style={{fontSize: "42px",   position: "relative",}} />
            
          <span className="absolute top-0 right-0  bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {cartCount &&cartCount}
          </span>
        </div>}
        </Link>
      </div>
    </div>
  );
};

export default Appbar;
