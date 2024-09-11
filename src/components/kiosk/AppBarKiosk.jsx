"use client";
import React from "react";
import { TiShoppingCart } from "react-icons/ti";
import { FaRegUserCircle } from "react-icons/fa";
import { IoHome } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { IoMdArrowRoundBack } from "react-icons/io";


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
    background: "linear-gradient(142deg, rgba(29,215,245,1) 0%, rgba(151,59,235,1) 66%, rgba(83,81,255,0.9837184873949579) 100%)"
};

const Appbar = () => {
    const router = useRouter();
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    return (
        <styles.styledElements.FlexContainer
            style={AppBarStyle}
            color="#fff"
            fldir="row"
            jc="space-between"
            ai="center"
            p={"20px 40px"}
        >
            <IoMdArrowRoundBack style={{ fontSize: "62px", marginRight: "20px", cursor: "pointer" }} onClick={() => router.back()} />
            <Link href="/kiosk/categories"><IoHome style={{ fontSize: "62px", marginRight: "20px", cursor: "pointer" }}  /> </Link>

            
            <Search />

            <styles.styledElements.FlexContainer gap="5px" jc="flex-end" ai="center">
                <p style={{ marginRight: "10px" }}>Hi, Abhijith K Rajendran</p>
                <div className="relative">
                <Link href="/kiosk/cart"> 
                <TiShoppingCart style={{ fontSize: "42px", cursor: "pointer",position:"relative" }}  /> 
                </Link>
               
                <span className="absolute top-0 right-0  bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">10</span>
                </div>
            </styles.styledElements.FlexContainer>
            {/* <styles.styledElements.FlexContainer gap="5px" jc="flex-end">
        <FaRegUserCircle style={{ fontSize: "42px" }} />
      </styles.styledElements.FlexContainer> */}
        </styles.styledElements.FlexContainer>
    );
};

export default Appbar;
