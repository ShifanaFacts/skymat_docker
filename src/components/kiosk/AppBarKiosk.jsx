"use client";
import React, { useEffect, useState, useRef } from "react";
import { TiShoppingCart } from "react-icons/ti";
import { IoHome } from "react-icons/io5";
import { useRouter, useParams } from "next/navigation";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useCartContext } from "@/contexts/CartContext";
import { useFilterContext } from "@/contexts/FilterContext";
import { useSnackbar } from "notistack";
import { BsSearch, BsXCircle } from "react-icons/bs";
import { useMediaQuery } from "@chakra-ui/react";
import Link from "next/link";
import axios from "axios";
import { useUserContext } from "@/contexts/UserContext";
import { FaSpinner } from "react-icons/fa";
import {Box} from "@chakra-ui/react";
import { RiArrowDropDownLine } from "react-icons/ri";
import { MdManageAccounts } from "react-icons/md";
import { AiOutlineLogout } from "react-icons/ai";
import styles from "@/styles/styles";
//

const AppBarStyle = {
  zIndex: 100,
  position: "sticky",
  top: 0,
  background:
    "linear-gradient(142deg, rgba(29,215,245,1) 0%, rgba(151,59,235,1) 66%, rgba(83,81,255,0.9837184873949579) 100%)",
};

const Appbar = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

  const router = useRouter();
  const params = useParams();
  const searchFilterText = params?.search;

  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  const { enqueueSnackbar } = useSnackbar();
  const { cartCount, updateCartCount } = useCartContext();
  const { setIsLoggedIn, userId,setTriedLogin,triedLogin } = useUserContext();
  const [dynamicFilterText, setDynamicFilterText] = useState("");
  const { updateFilter, setFilterLoading, filterloading } = useFilterContext();
  const [showDropDown, setShowDropDown] = useState(false);
  const dropdownRef=useRef() 

  const [uniqueToken, setUniqueToken] = useState(null);
  useEffect(()=>{
    setUniqueToken(localStorage?.getItem("token"));
  },[])
  // 
  const logoutIndicateFunction=()=>{
    router.push("/kiosk")
    setTriedLogin(false)
    localStorage.removeItem("token");
    localStorage.removeItem('lgd_un');
    setIsLoggedIn(false)
    enqueueSnackbar("Logged Out", {
      autoHideDuration: 3000,
      variant: "success",
    });
  }
  // 
  const profileArray = [
    {
      id:1,
      header: uniqueToken ? "Log Out" : "Log In",
      link: "",
      onClickFunction: () => {
        uniqueToken ? logoutIndicateFunction() : setTriedLogin(true);
      },
      icon: <AiOutlineLogout />,
    },
  ];
  // 
  const getCartDetails = async () => {
    if (userId) {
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
          updateCartCount(productsData?.length);
        }
      } catch (err) {
        console.error("Error fetching products list: ", err);
      }
    }
  };
// 
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      getCartDetails();
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [userId]);

  const handleChange = (e) => {
    setDynamicFilterText(e.target.value);
  };
  const clearInput = () => {
    router.push("/kiosk/categories/");
    setDynamicFilterText("");
  };

  // search called
  const filterSearchCall = () => {
    if (dynamicFilterText?.trim() === "") {
      return null;
    } else {
      router.push(`/kiosk/search/${dynamicFilterText}`);
      if (dynamicFilterText === decodeURIComponent(searchFilterText)) {
        setFilterLoading(false);
      } else {
        setFilterLoading(true);
      }
    }
  };

  //
  return (
    <div
      style={AppBarStyle}
      className="universal-flex justify-between gap-3 py-2 px-2 md:py-[20px] md:px-[40px] text-white"
    >
      <div className="flex flex-row items-center gap-2">
        <IoMdArrowRoundBack
          className="text-[50px] cursor-pointer"
          onClick={() => {
            router.back();
            updateFilter([]);
            setDynamicFilterText("");
          }}
        />
        {isLargerThan576 && (
          <Link href="/kiosk/categories">
            <IoHome
              className="text-[50px] cursor-pointer"
              onClick={() => {
                updateFilter([]);
                setDynamicFilterText("");
              }}
            />
          </Link>
        )}
        <div className="w-[70%] h-[60px] p-[10px] flex items-center border border-white border-opacity-50 rounded-full relative">
          <input
            className="w-full py-[15px] px-[25px] border-none bg-transparent outline-none text-white text-[24px]"
            onChange={handleChange}
            value={dynamicFilterText}
          />
          <BsSearch
            onClick={() => {
              filterSearchCall();
            }}
            className="text-white text-[30px] cursor-pointer absolute right-3"
          />
        </div>
        {filterloading && (
          <FaSpinner className="text-white text-[30px]  animate-spin" />
        )}
        {!isLargerThan576 && (
          <Link href="/kiosk/categories">
            <IoHome
              className="text-[50px] cursor-pointer"
              onClick={() => {
                updateFilter([]);
                setDynamicFilterText("");
              }}
            />
          </Link>
        )}
      </div>
      <div className="flex flex-row lg:gap-4 gap-2 justify-end items-center ">
        <p>Hi, Abhijith K Rajendran</p>
        <Link href="/kiosk/cart">
          <div className="relative cursor-pointer">
            <TiShoppingCart
              style={{ fontSize: "42px", position: "relative" }}
            />
            <span className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {cartCount && cartCount}
            </span>
          </div>
        </Link>
         {/* account */}
      <Box
        ref={dropdownRef}
        as="button"
        sx={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
          borderRadius: "md",
          transition: "background-color 0.2s",
          color:"#fff",
         
        }}
        onClick={() => setShowDropDown((show) => !show)}
      >
        <MdManageAccounts style={{...styles.iconStyle.headerIconsStyle,color:"#ffffff"}} />
        <div className="flex flex-col relative">
          <RiArrowDropDownLine style={{...styles.iconStyle.headerIconsStyle,color:"#ffffff"}} />
          <div
            //  -----------------dropdown----------------------
            className={`absolute z-50 top-10 right-0 bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700 ${
              showDropDown ? "block" : "hidden"
            }`}
          >
            <ul className="py-2 text-sm text-gray-700 dark:text-gray-200 text-left">
              {profileArray?.map((item, index) => (
                <li href={index} onClick={item?.onClickFunction}>
                  <Link
                    href={item?.link}
                    className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white  text-left"
                  >
                    <div className="flex flex-row items-center gap-2 font-semibold text-md">
                      <div className="text-[20px]">{item.icon}</div>
                      <div>{item?.header}</div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Box>
      </div>
     
    </div>
  );
};

export default Appbar;
