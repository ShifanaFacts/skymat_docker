"use client";
import { useState, useEffect, useRef } from "react";
import {
  Box,
  Flex,
  IconButton,
  Stack,
  useDisclosure,
  useBreakpointValue,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Grid,
} from "@chakra-ui/react";
import { FaBars } from "react-icons/fa";
import { IoMdCart } from "react-icons/io";
import { MdFavoriteBorder } from "react-icons/md";
import { FaRegHourglassHalf } from "react-icons/fa6";
import Filter from "@/components/common/Filter";
import Image from "next/image";
import { MdFilterListAlt } from "react-icons/md";
import { HiOutlineUserCircle } from "react-icons/hi2";
import styles from "@/styles/styles";
import {
  useRouter,
  usePathname,
  useSearchParams,
  useParams,
} from "next/navigation";
import { useMediaQuery } from "@chakra-ui/react";
import HeaderDrop from "@/components/common/HeaderDrop";
import { useCartContext } from "@/contexts/CartContext";
import Link from "next/link";
import axios from "axios";
import { CiFilter } from "react-icons/ci";
import { FiPackage } from "react-icons/fi";
import { useFilterContext } from "@/contexts/FilterContext";
import styled from "styled-components";
import {
  RangeSlider,
  RangeSliderTrack,
  RangeSliderFilledTrack,
  RangeSliderThumb,
} from "@chakra-ui/react";
import { Checkbox, CheckboxGroup } from "@chakra-ui/react";
import { useUserContext } from "@/contexts/UserContext";
import { IoSearchSharp } from "react-icons/io5";
import OnlineSearchBar from "@/components/common/OnlineSearchBar";
import { FaSearch } from "react-icons/fa";
import { IoCloseOutline } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import { MdManageAccounts } from "react-icons/md";
import { PiKeyReturnDuotone } from "react-icons/pi";
import { FaRegAddressCard } from "react-icons/fa6";
import { AiOutlineLogout } from "react-icons/ai";
import { useSnackbar } from "notistack";
//
const iconStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  fontSize: "13px",
  cursor: "pointer",
};
const headerStyle = {
  borderBottom: "1px solid #cecece",
  position: "sticky",
  top: -1,
  zIndex: 1000,
};

const ResponsiveHeader = () => {
  const {
    isOpen: isLeftOpen,
    onOpen: onLeftOpen,
    onClose: onLeftClose,
  } = useDisclosure();
  const {
    isOpen: isRightOpen,
    onOpen: onRightOpen,
    onClose: onRightClose,
  } = useDisclosure();
  // constants
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;
  //
  const isDesktop = useBreakpointValue({ base: false, md: true });
  const [isLargerThan1536] = useMediaQuery("(min-width: 1536px)");
  const { enqueueSnackbar } = useSnackbar();
  const [searchText, setSearchText] = useState("");
  const [productCategories, setProductCategories] = useState([]);
  const [productBrands, setProductBrands] = useState([]);
  const [filterIconClicked, setFilterIconClicked] = useState(false);
  const [showDropDown, setShowDropDown] = useState(false);
  const [showCatDrop, setShowCatDrop] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const dropdownRef = useRef(null);
  const categoriesDropRef = useRef(null);
  //
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const isrequestActive = pathname === "/online/request";
  const iscartActive = pathname === "/online/cart";
  // context
  const {
    cartCount,
    updateCartCount,
    updateRequestCount,
    requestCount,
    setGrandTotal,
    setDeliveryCharge,
  } = useCartContext();
  const {
    setIsLoggedIn,
    userId,
    setTriedLogin,
    isLoggedIn,
    hasToken,
    triedLogin,
  } = useUserContext();
  const {
    updateFilter,
    setFilterLoading,
    filterloading,
    setTheInlineLoading,
    theInlineLoading,
    setTriggerFilter,
  } = useFilterContext();

  // useEffect(() => {
  //   const activeNav = sessionStorage.getItem("NavActive");
  //   if (activeNav) {
  //     setIsHovered(activeNav);
  //   }
  // }, [isHovered]);

  // show logout option only if it is logged in

  useEffect(() => {
    setShowDropDown(false);
    getProductCategories();
    getBrandCategories();

    if (hasToken) {
      getCartDetails();
    } else {
      const guestCart = localStorage.getItem("guest_cart" || "[]");
      if (guestCart) {
        const cartItems = JSON.parse(guestCart);
        const availableCartItems = cartItems?.filter(
          (item) => item.productOnRequest === false
        );
        const availableReqItems = cartItems?.filter(
          (item) => item.productOnRequest === true
        );
      }
    }
  }, [hasToken, params, pathname, userId]);

  const handleCatDropShow = (headerItem) => {
    setShowCatDrop(headerItem);
  };

  const getCartDetails = async () => {
    if (userId) {
      try {
        const token = localStorage.getItem("token");

        const productsList = await axios.post(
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

        if (productsList?.data?.[0]?.data?.cartItems) {
          const productsData = productsList?.data?.[0]?.data?.cartItems?.Table;
          const cartOverview = productsList?.data?.[0]?.data?.cartItems?.Table1;
          const RequestedData =
            productsList?.data?.[0]?.data?.cartItems?.Table2;
          updateCartCount(productsData?.length);
          updateRequestCount(RequestedData?.length);
          setGrandTotal(cartOverview?.[0]?.CART_TOTAL);
          setDeliveryCharge(cartOverview?.[0]?.DELIVERY_CHARGE || 0);
          console.log(cartOverview, "cartOverview");
        }
      } catch (err) {
        console.error("Error fetching products list: ", err);
      }
    }
  };
  const guestCartDetails = async (ProductArray, userId = "") => {
    const productIds = ProductArray?.map((item) => item.productCode) || [];
    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["getGuestCart"],
        productData: ProductArray,
      });

      if (response) {
        setLoading(false);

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
          setQuantityRerender((prev) => !prev);
          setDeliveryCharge(deliveryCharge.DELIVERY_CHARGE);
          const lastProductDetails = cartData[cartData?.length - 1];
        }
      } else {
        setLoading(false);
      }
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };
  // getting product categories from FEAPI
  const getProductCategories = async () => {
    try {
      const { data } = await axios.post(
        "/api/open_gate",
        {
          containerId: ["GetProductsCategory"],
          loginId: userId || "", // Use empty string if userId is not available
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (data?.[0]?.data?.categories) {
        const categoryData = data[0].data.categories;
        setProductCategories(categoryData);
      } else {
        setProductCategories([]); // Handle case where categories are not found
      }
    } catch (err) {
      // setError("Error fetching product categories.");
      console.error("Error fetching product categories: ", err);
    }
  };
  // getting product categories from FEAPI
  const getBrandCategories = async () => {
    try {
      const { data } = await axios.post(
        "/api/open_gate",
        {
          containerId: ["GetBrands"],
          loginId: userId || "", // Use empty string if userId is not available
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (data?.[0]?.data?.brands) {
        const brandsData = data[0].data?.brands;
        setProductBrands(brandsData);
      } else {
        setProductBrands([]); // Handle case where categories are not found
      }
    } catch (err) {
      // setError("Error fetching product categories.");
      console.error("Error fetching Brand categories: ", err);
    }
  };

  //
  const logoutIndicateFunction = () => {
    setTriedLogin(false);
    localStorage.removeItem("token");
    localStorage.removeItem("lgd_un");
    setIsLoggedIn(false);
    router.push("/");
    enqueueSnackbar("Logged Out", {
      autoHideDuration: 3000,
      variant: "success",
    });
  };
  //
  const headerArray = [
    { id: 1, header: "HOME", link: "/online", media: "sm-md" },
    {
      id: 2,
      header: "PRODUCTS",
      link: "/online/shop",
      media: "sm-md",
      dropItem: productCategories,
    },
    // { id: 3, header: "PRODUCTS (ON REQUEST)", link: "/online/products-on-request", media: "sm-md" },
    {
      id: 4,
      header: "OUR BRANDS",
      link: "/online/our-brands",
      media: "sm-md",
      dropItem: productBrands,
    },
    { id: 5, header: "ABOUT US", link: "/online/about-us", media: "sm-md" },
    { id: 6, header: "CONTACT US", link: "/online/contact-us", media: "sm-md" },
    { id: 7, header: "MY ACCOUNT", link: "/online/user-profile", media: "sm" },
    { id: 8, header: "CART", link: "/online/cart", media: "sm" },
    { id: 9, header: "REQUEST", link: "/online/request", media: "sm" },
  ];
  //
  const profileArray = [
    {
      id: 1,
      header: "PROFILE",
      link: "/online/user-profile",
      icon: <HiOutlineUserCircle />,
    },
    // {
    //   id: 2,
    //   header: "ADDRESS",
    //   link: "/online/address",
    //   icon: <FaRegAddressCard />,
    // },
    {
      id: 4,
      header: hasToken && userId ? "Log Out" : "Log In",
      link: "",
      onClickFunction: () => {
        hasToken && userId ? logoutIndicateFunction() : setTriedLogin(true);
      },
      icon: <AiOutlineLogout />,
    },
  ];

  // search called
  const enterClicked = (e) => {
    if (e?.key === "Enter") {
      if (searchText.trim() === "") {
        router.push(`/online/shop`);
      } else {
        router.push(`/online/search/${encodeURIComponent(searchText)}`);
      }
      if (searchText === decodeURIComponent(params?.text)) {
        setTheInlineLoading(false);
      }
    }
  };

  //
  // Function to handle clearing the input field
  const handleClearSearch = () => {
    setSearchText("");
    setFilterIconClicked(false);
  };

  const appliedFilter = () => {
    setFilterIconClicked(false);
    setTriggerFilter((prev) => prev + 1);
  };
  //
  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current.contains(event.target)) {
        setShowDropDown(true);
      } else {
        setShowDropDown(false);
      }
    }
    document.addEventListener("mouseclick", handleClickOutside);
    return () => {
      document.removeEventListener("mouseclick", handleClickOutside);
    };
  }, [dropdownRef]);

  return (
    <>
      {/* {showDropDown && <HeaderDrop />} */}
      <Box
        as="header"
        bg="#fff"
        color="#000"
        py={isDesktop ? 4 : 2}
        px={isDesktop ? styles.paddings.xlarge : "10px"}
        style={headerStyle}
      >
        <Flex align="center" justify="space-between">
          {isDesktop ? (
            <>
              <styles.styledElements.FlexContainer width="fit-content">
                <Link href="/online">
                  <img
                    src="/assets/images/logo/logo.jpg"
                    style={styles.logostyle}
                    alt="logo"
                  />
                </Link>
              </styles.styledElements.FlexContainer>
              <Grid
                align="center"
                gap={1}
                width="100%"
                display="flex"
                justifyContent="space-between"
              >
                {/* <Grid
                  display="flex"
                  flexDirection="row"
                  align="center"
                  gap="30px"
                  // width="77.84%"
                  width="100%"
                  justifyContent="center"
                >
                  {headerArray
                    ?.filter((item) => item.media === "sm-md")
                    ?.map((item, i) => (
                      <>
                        <Link
                          key={i}
                          style={{ ...iconStyle, position: "relative" }}
                          href={item.link}
                        >
                          <div
                            onClick={() => {
                              localStorage.setItem("NavActive", item.header);
                            }}
                            onMouseEnter={() => {
                              setIsHovered(item.header);
                              handleCatDropShow(item.header);
                            }}
                            onMouseLeave={() => {
                              setIsHovered("");
                            }}
                            style={{
                              borderRadius:"20px",
                              background:
                                pathname === item.link
                                  ? "linear-gradient(90deg, rgba(56,161,219,1) 27%, rgba(86,61,145,0.9641106442577031) 100%)"
                                  : isHovered == item.header
                                    ? "linear-gradient(90deg, rgba(56,161,219,1) 27%, rgba(86,61,145,0.9641106442577031) 100%)"
                                    : "transparent",
                              color:
                                pathname === item.link ||
                                  isHovered == item.header
                                  ? "#fff"
                                  : "#000",
                              fontWeight: 500,
                              padding: "6px 10px",
                              // borderRadius: "50px",
                              transition: "background 0.8s",
                            }}

                          >
                            {item.header}
                          </div>
                          {item?.dropItem && showCatDrop == item.header && (
                            <div
                              ref={categoriesDropRef}
                              onMouseLeave={() => setShowCatDrop(false)}
                              style={{
                                position: "absolute",
                                top: "50px",
                                padding: "10px 5px",
                                left: "0",
                                minWidth: "200px",
                                borderRadius: "4px",
                                backgroundColor: "#fff",
                                boxShadow: "rgb(166 179 207) 0px 4px 6px",
                                zIndex: 1000,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                              }}
                            >
                              {item?.dropItem?.map((cat, i) => {
                                return (
                                  <p
                                    onClick={(e) => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      setIsHovered(item.header);
                                      router.push(
                                        `/online/shop/${cat?.STK_GRP1_DOCNO}/${cat?.STK_GRP1_DESC}`
                                      );
                                    }}
                                    key={cat?.STK_GRP1_DOCNO}
                                    style={{
                                      padding: "5px",
                                      borderRadius: "5px",
                                      cursor: "pointer",
                                      color: "#000",
                                      fontWeight: 500,
                                    }}
                                    onMouseEnter={(e) => {
                                      e.target.style.backgroundColor =
                                        "rgba(56, 161, 219, 0.2)";
                                      e.target.style.color = "#0066CC";
                                    }}
                                    onMouseLeave={(e) => {
                                      e.target.style.backgroundColor =
                                        "transparent";
                                      e.target.style.color = "#000";

                                    }}
                                  >
                                    {cat?.STK_GRP1_DESC}
                                  </p>
                                );
                              })}
                            </div>
                          )}
                        </Link>
                      </>
                    ))}
                </Grid> */}
                <Grid
                  display="flex"
                  flexDirection="row"
                  align="center"
                  gap="20px"
                  width="100%"
                  justifyContent="center"
                >
                  {headerArray
                    ?.filter((item) => item.media === "sm-md")
                    ?.map((item, i) => (
                      <Link
                        key={i}
                        style={{
                          ...iconStyle,
                          position: "relative",
                          textDecoration: "none",
                        }}
                        href={item.link}
                      >
                        <div
                          // onClick={() => {
                          //   localStorage.setItem("NavActive", item.header);
                          // }}
                          ref={categoriesDropRef}
                          onMouseEnter={() => {
                            setIsHovered(item.header);
                            handleCatDropShow(item.header);
                          }}
                          onMouseLeave={() => {
                            setIsHovered(false);
                          }}
                          style={{
                            // padding: "10px 14px",
                            padding: "10px",
                            textAlign: "center",
                            fontSize: "12px",
                            fontWeight: 500,
                            textTransform: "uppercase",
                            letterSpacing: "1px",
                            position: "relative",
                            overflow: "hidden",
                            transition: "transform 0.3s ease, color 0.3s ease",
                            backgroundColor: "transparent",
                            color:
                              pathname === item.link ||
                              isHovered === item.header
                                ? "#38a1db"
                                : "#333", // Change color on hover/selection
                            transform:
                              pathname === item.link ||
                              isHovered === item.header
                                ? "scale(1)"
                                : "scale(1)", // Subtle scaling
                          }}
                        >
                          {item.header}

                          {/* Underline Animation */}
                          <div
                            style={{
                              position: "absolute",
                              bottom: "0",
                              left: "0",
                              right: "0",
                              height: "3px",
                              background:
                                "linear-gradient(90deg, #38a1db, #563d91)", // Visible gradient for underline
                              transform:
                                isHovered === item.header ||
                                pathname === item.link
                                  ? "scaleX(1)"
                                  : "scaleX(0)", // Animate underline visibility
                              transformOrigin: "left center", // Animate from left to right
                              transition: "transform 0.3s ease-in-out",
                            }}
                          ></div>
                        </div>

                        {/* Drop-down menu logic */}
                        {item?.dropItem && showCatDrop === item.header && (
                          <div
                            ref={categoriesDropRef}
                            onMouseLeave={() => {
                              handleCatDropShow(false);
                              setShowCatDrop(false);
                            }}
                            style={{
                              position: "absolute",
                              top: "50px",
                              padding: "10px 5px",
                              left: "0",
                              minWidth: "200px",
                              borderRadius: "4px",
                              backgroundColor: "#fff",
                              boxShadow: "rgb(166 179 207) 0px 4px 6px",
                              zIndex: 1000,
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                            }}
                          >
                            {item?.dropItem?.map((cat, i) => (
                              <p
                                key={i}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setIsHovered(item.header);
                                  const path = cat?.STK_GRP1_DOCNO
                                    ? `/online/shop/${cat.STK_GRP1_DOCNO}/${cat.STK_GRP1_DESC}`
                                    : `/online/our-brands/${cat?.STK_GRP3_DOCNO}/${cat?.STK_GRP3_DESC}`;

                                  router.push(path);
                                }}
                                style={{
                                  padding: "8px 12px",
                                  borderRadius: "5px",
                                  cursor: "pointer",
                                  color: "#333",
                                  fontWeight: 500,
                                  transition: "background 0.2s, color 0.2s",
                                }}
                                onMouseEnter={(e) => {
                                  e.target.style.backgroundColor =
                                    "rgba(56, 161, 219, 0.1)";
                                  e.target.style.color = "#0066CC";
                                }}
                                onMouseLeave={(e) => {
                                  e.target.style.backgroundColor =
                                    "transparent";
                                  e.target.style.color = "#333";
                                }}
                              >
                                {cat?.STK_GRP1_DESC
                                  ? cat?.STK_GRP1_DESC
                                  : cat?.STK_GRP3_DESC}
                              </p>
                            ))}
                          </div>
                        )}
                      </Link>
                    ))}
                </Grid>

                <Grid width="22.16%" display="flex" justifyContent="right">
                  {filterIconClicked && (
                    <Box display="flex" animation="fadeIn 0.3s ease">
                      <OnlineSearchBar
                        setSearchText={setSearchText}
                        searchText={searchText}
                        enterClicked={enterClicked}
                        filterloading={filterloading}
                      />

                      <Box
                        onClick={handleClearSearch}
                        as="button"
                        sx={{
                          display: "inline-flex",
                          padding: "8px",
                          borderRadius: "md",
                          transition: "background-color 0.2s",
                          _hover: {
                            backgroundColor: "gray.200",
                          },
                        }}
                      >
                        <IoCloseOutline style={{ fontSize: "22px" }} />
                      </Box>
                    </Box>
                  )}

                  {!searchText && !filterIconClicked && (
                    <Box
                      onClick={() => setFilterIconClicked(true)}
                      as="button"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "8px",
                        borderRadius: "md",
                        transition: "background-color 0.2s",
                        _hover: {
                          backgroundColor: "gray.200",
                        },
                      }}
                    >
                      {/* {pathname?.includes("shop") && ( */}
                      <FaSearch
                        style={{
                          ...styles.iconStyle.headerIconsStyle,
                          fontSize: "22px",
                        }}
                      />
                      {/* )} */}
                    </Box>
                  )}
                </Grid>
              </Grid>

              <Flex align="center" gap={2}>
                {/* {isLoggedIn && ( */}
                <Link href="/online/request">
                  <Box
                    as="button"
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "8px",
                      borderRadius: "md",
                      transition: "background-color 0.2s",
                      position: "relativae",
                      _hover: {
                        backgroundColor: "gray.200",
                      },
                    }}
                  >
                    <FaRegHourglassHalf
                      style={{
                        ...styles.iconStyle.headerIconsStyle,
                        fontSize: "20px",
                        color: isrequestActive ? "#38a1db" : "#000",
                      }}
                    />
                    <span
                      style={{
                        marginLeft: "13px",
                        position: "absolute",
                        top: "18px",
                        backgroundColor: "red",
                        color: "white",
                        borderRadius: "50%",
                        padding: "3px 6px",
                        fontSize: "12px",
                        fontWeight: "bold",
                        lineHeight: 1,
                      }}
                    >
                      {requestCount}
                    </span>
                  </Box>
                </Link>
                <Link href="/online/cart">
                  <Box
                    as="button"
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "8px",
                      borderRadius: "md",
                      transition: "background-color 0.2s",
                      position: "relativae",
                      _hover: {
                        backgroundColor: "gray.200",
                      },
                    }}
                  >
                    <IoMdCart
                      style={{
                        ...styles.iconStyle.headerIconsStyle,
                        color: iscartActive ? "#38a1db" : "#000",
                      }}
                    />
                    <span
                      style={{
                        marginLeft: "13px",
                        position: "absolute",
                        top: "18px",
                        backgroundColor: "red",
                        color: "white",
                        borderRadius: "50%",
                        padding: "3px 6px",
                        fontSize: "12px",
                        fontWeight: "bold",
                        lineHeight: 1,
                      }}
                    >
                      {cartCount}
                    </span>
                  </Box>
                </Link>
                {/* // )} */}
                {/* account */}
                <Box
                  ref={dropdownRef}
                  as="button"
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "row",
                    padding: "8px",
                    borderRadius: "md",
                    transition: "background-color 0.2s",
                    _hover: {
                      backgroundColor: "gray.200",
                    },
                  }}
                  onClick={() => setShowDropDown((show) => !show)}
                >
                  <MdManageAccounts style={styles.iconStyle.headerIconsStyle} />
                  <div className="flex flex-col relative">
                    <RiArrowDropDownLine
                      style={styles.iconStyle.headerIconsStyle}
                    />
                    <div
                      //  -----------------dropdown----------------------
                      className={`absolute z-50 top-10 right-0 bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700 ${
                        showDropDown ? "block" : "hidden"
                      }`}
                    >
                      <ul className="py-2 text-sm text-gray-700 dark:text-gray-200 text-left">
                        {profileArray?.map((item, index) => {
                          if (item?.header === "Log In") {
                            return (
                              <li key={index} onClick={item?.onClickFunction}>
                                <Link
                                  href={item?.link}
                                  className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white  text-left"
                                >
                                  <div className="flex flex-row items-center gap-2 font-semibold text-md">
                                    <div className="text-[20px]">
                                      {item.icon}
                                    </div>
                                    <div>{item?.header}</div>
                                  </div>
                                </Link>
                              </li>
                            );
                          } else if (hasToken) {
                            return (
                              <li href={index} onClick={item?.onClickFunction}>
                                <Link
                                  href={item?.link}
                                  className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white  text-left"
                                >
                                  <div className="flex flex-row items-center gap-2 font-semibold text-md">
                                    <div className="text-[20px]">
                                      {item.icon}
                                    </div>
                                    <div>{item?.header}</div>
                                  </div>
                                </Link>
                              </li>
                            );
                          }
                        })}
                      </ul>
                    </div>
                  </div>
                </Box>
              </Flex>
            </>
          ) : (
            <div
              style={{
                padding: "0px",
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <IconButton
                aria-label="Open menu"
                icon={<FaBars />}
                onClick={onLeftOpen}
                variant="outline"
                colorScheme="blue"
              />
              <Flex align="center" gap={1}>
                <Grid display="flex" justifyContent="right">
                  {filterIconClicked && (
                    <Box display="flex" animation="fadeIn 0.3s ease">
                      <OnlineSearchBar
                        setSearchText={setSearchText}
                        searchText={searchText}
                        enterClicked={enterClicked}
                        filterloading={filterloading}
                      />

                      <Box
                        onClick={handleClearSearch}
                        as="button"
                        sx={{
                          display: "inline-flex",
                          padding: "8px",
                          borderRadius: "md",
                          transition: "background-color 0.2s",
                          _hover: {
                            backgroundColor: "gray.200",
                          },
                        }}
                      >
                        <IoCloseOutline style={{ fontSize: "22px" }} />
                      </Box>
                    </Box>
                  )}

                  {!searchText && !filterIconClicked && (
                    <Box
                      onClick={() => setFilterIconClicked(true)}
                      as="button"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "8px",
                        borderRadius: "md",
                        transition: "background-color 0.2s",
                        _hover: {
                          backgroundColor: "gray.200",
                        },
                      }}
                    >
                      <FaSearch
                        style={{
                          ...styles.iconStyle.headerIconsStyle,
                          fontSize: "18px",
                        }}
                      />
                    </Box>
                  )}
                </Grid>
                {!filterIconClicked && (
                  <Flex align="center" gap={1}>
                    {pathname?.includes("shop/") && (
                      <Box
                        as="button"
                        onClick={onRightOpen}
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: "4px",
                          borderRadius: "md",
                          transition: "background-color 0.2s",
                          _hover: {
                            backgroundColor: "gray.200",
                          },
                        }}
                      >
                        <MdFilterListAlt
                          style={{
                            ...styles.iconStyle.headerIconsStyle,
                            fontSize: "22px",
                          }}
                        />
                      </Box>
                    )}

                    <Link href="/online/request">
                      <Box
                        as="button"
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: "8px",
                          borderRadius: "md",
                          transition: "background-color 0.2s",
                          position: "relativae",
                          _hover: {
                            backgroundColor: "gray.200",
                          },
                        }}
                      >
                        <FaRegHourglassHalf
                          style={{
                            ...styles.iconStyle.headerIconsStyle,
                            fontSize: "20px",
                            color: isrequestActive ? "#38a1db" : "#000",
                          }}
                        />
                        <span
                          style={{
                            marginLeft: "13px",
                            position: "absolute",
                            top: "18px",
                            backgroundColor: "red",
                            color: "white",
                            borderRadius: "50%",
                            padding: "3px 6px",
                            fontSize: "12px",
                            fontWeight: "bold",
                            lineHeight: 1,
                          }}
                        >
                          {requestCount}
                        </span>
                      </Box>
                    </Link>
                    <Link href="/online/cart">
                      <Box
                        as="button"
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: "8px",
                          borderRadius: "md",
                          transition: "background-color 0.2s",
                          position: "relativae",
                          _hover: {
                            backgroundColor: "gray.200",
                          },
                        }}
                      >
                        <IoMdCart
                          style={{
                            ...styles.iconStyle.headerIconsStyle,
                            fontSize: "22px",
                            color: iscartActive ? "#38a1db" : "#000",
                          }}
                        />
                        <span
                          style={{
                            marginLeft: "13px",
                            position: "absolute",
                            top: "18px",
                            backgroundColor: "red",
                            color: "white",
                            borderRadius: "50%",
                            padding: "3px 6px",
                            fontSize: "12px",
                            fontWeight: "bold",
                            lineHeight: 1,
                          }}
                        >
                          {cartCount}
                        </span>
                      </Box>
                    </Link>

                    <Box
                      ref={dropdownRef}
                      as="button"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexDirection: "row",
                        padding: "8px",
                        borderRadius: "md",
                        transition: "background-color 0.2s",
                        _hover: {
                          backgroundColor: "gray.200",
                        },
                      }}
                      onClick={() => setShowDropDown((show) => !show)}
                    >
                      <MdManageAccounts
                        style={{
                          ...styles.iconStyle.headerIconsStyle,
                          fontSize: "22px",
                        }}
                      />
                      <div className="flex flex-col relative">
                        <RiArrowDropDownLine
                          style={styles.iconStyle.headerIconsStyle}
                        />
                        <div
                          className={`absolute z-50 top-10 right-0 bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700 ${
                            showDropDown ? "block" : "hidden"
                          }`}
                        >
                          <ul className="py-2 text-sm text-gray-700 dark:text-gray-200 text-left">
                            {profileArray?.map((item, index) => {
                              if (item?.header === "Log In") {
                                return (
                                  <li
                                    key={index}
                                    onClick={item?.onClickFunction}
                                  >
                                    <Link
                                      href={item?.link}
                                      className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white  text-left"
                                    >
                                      <div className="flex flex-row items-center gap-2 font-semibold text-md">
                                        <div className="text-[20px]">
                                          {item.icon}
                                        </div>
                                        <div>{item?.header}</div>
                                      </div>
                                    </Link>
                                  </li>
                                );
                              } else if (hasToken && userId) {
                                return (
                                  <li
                                    key={index}
                                    onClick={item?.onClickFunction}
                                  >
                                    <Link
                                      href={item?.link}
                                      className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white  text-left"
                                    >
                                      <div className="flex flex-row items-center gap-2 font-semibold text-md">
                                        <div className="text-[20px]">
                                          {item.icon}
                                        </div>
                                        <div>{item?.header}</div>
                                      </div>
                                    </Link>
                                  </li>
                                );
                              }
                            })}
                          </ul>
                        </div>
                      </div>
                    </Box>
                  </Flex>
                )}
              </Flex>
              {/* ----------------------------- */}
              <Drawer
                placement="left"
                onClose={onLeftClose}
                isOpen={isLeftOpen}
              >
                <DrawerOverlay />
                <DrawerContent>
                  <DrawerCloseButton />
                  <DrawerHeader>Menu</DrawerHeader>
                  <DrawerBody>
                    <Stack spacing={2}>
                      {headerArray.map((item, i) => (
                        <Link
                          key={i}
                          onClick={() => {
                            onLeftClose();
                          }}
                          href={item.link}
                        >
                          <div
                            style={{
                              background:
                                pathname === item.link &&
                                "linear-gradient(90deg, rgba(56,161,219,1) 27%, rgba(86,61,145,0.9641106442577031) 100%)",
                              backgroundClip: pathname === item.link && "text",
                              color:
                                pathname === item.link ? "transparent" : "#000",
                              fontWeight: 500,
                            }}
                          >
                            {item.header}
                          </div>
                        </Link>
                      ))}
                    </Stack>
                  </DrawerBody>
                </DrawerContent>
              </Drawer>
              <Drawer
                placement="right"
                onClose={onRightClose}
                isOpen={isRightOpen}
              >
                <DrawerOverlay />
                <DrawerContent>
                  <DrawerCloseButton />
                  <DrawerHeader>Filter</DrawerHeader>
                  {/* <DrawerBody> */}
                  <Filter
                    priceDetails={{ min: 12, max: 22 }}
                    fromHeader={true}
                    appliedFilter={appliedFilter}
                  />
                  {/* </DrawerBody> */}
                </DrawerContent>
              </Drawer>
            </div>
          )}
        </Flex>
      </Box>
    </>
  );
};

export default ResponsiveHeader;
