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

  //
  const isDesktop = useBreakpointValue({ base: false, xl: true });
  const [isLargerThan1536] = useMediaQuery("(min-width: 1536px)");
  const { enqueueSnackbar } = useSnackbar();

  const [selectedFilters, setSelectedFilters] = useState([
    {
      price: [0, 100],
    },
    {
      color: [],
    },
    {
      packing: [],
    },
  ]);
  const [searchText, setSearchText] = useState("");
  const [filterIconClicked, setFilterIconClicked] = useState(false);
  const [showDropDown, setShowDropDown] = useState(false);

  const dropdownRef = useRef(null);
  // 
  const [uniqueToken, setUniqueToken] = useState(null);
  useEffect(()=>{
    setUniqueToken(localStorage?.getItem("token"));
  },[])
  // 
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  // context
  const { cartCount, updateCartCount } = useCartContext();
  const { setIsLoggedIn, userId, setTriedLogin, triedLogin } = useUserContext();
  const {
    updateFilter,
    setFilterLoading,
    filterloading,
    setTheInlineLoading,
    theInlineLoading,
  } = useFilterContext();

  // function
  const handleCheckboxChange = (e) => {
    const filterTitle = e.target.getAttribute("name");
    const filterValue = e.target.getAttribute("id");
    let updatedFilters = [...selectedFilters];

    // Find the index of the filter
    const filterIndex = updatedFilters.findIndex(
      (filter) => Object.keys(filter)[0] === filterTitle
    );

    if (filterIndex === -1) {
      // If the filter doesn't exist, add it
      updatedFilters.push({ [filterTitle]: [filterValue] });
    } else {
      // If the filter exists, update its value array
      let valuesArray = updatedFilters[filterIndex][filterTitle];
      if (valuesArray.includes(filterValue)) {
        // If the value is already selected, remove it
        valuesArray = valuesArray.filter((value) => value !== filterValue);
        if (valuesArray.length === 0) {
          // If no values left, remove the entire filter
          updatedFilters.splice(filterIndex, 1);
        } else {
          // Otherwise, update the value array
          updatedFilters[filterIndex][filterTitle] = valuesArray;
        }
      } else {
        // If the value is not in the array, add it
        updatedFilters[filterIndex][filterTitle] = [
          ...valuesArray,
          filterValue,
        ];
      }
    }

    // Update the state with the modified filters
    setSelectedFilters(updatedFilters);
  };

  const handlePriceChange = (e) => {
    setSelectedFilters((prev) => {
      const updatedFilters = [...prev];
      updatedFilters[0]["price"] = e;
      return updatedFilters;
    });
  };

  const handleApplyFilterClick = () => {
    updateFilter(selectedFilters);
  };
  // dummy jSON
  const colors = [
    {
      color: "Red",
      hexcode: "#FF0000",
    },
    {
      color: "Green",
      hexcode: "#00FF00",
    },
    {
      color: "Blue",
      hexcode: "#0000FF",
    },
    {
      color: "Yellow",
      hexcode: "#FFFF00",
    },
    {
      color: "Purple",
      hexcode: "#800080",
    },
    {
      color: "Orange",
      hexcode: "#FFA500",
    },
    {
      color: "Pink",
      hexcode: "#FFC0CB",
    },
    {
      color: "Brown",
      hexcode: "#A52A2A",
    },
    {
      color: "Black",
      hexcode: "#000000",
    },
    {
      color: "White",
      hexcode: "#FFFFFF",
    },
  ];

  const packing = [
    {
      id: 1,
      packing: "Box",
    },
    {
      id: 2,
      packing: "Bag",
    },
    {
      id: 3,
      packing: "Crate",
    },
    {
      id: 4,
      packing: "Pallet",
    },
    {
      id: 5,
      packing: "Carton",
    },
    {
      id: 6,
      packing: "Envelope",
    },
    {
      id: 7,
      packing: "Wrapper",
    },
    {
      id: 8,
      packing: "Bottle",
    },
    {
      id: 9,
      packing: "Tin",
    },
    {
      id: 10,
      packing: "Canister",
    },
  ];
  //

  const getCartDetails = async () => {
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
  };
  // show logout option only if it is logged in
  useEffect(() => {
    if (uniqueToken) {
      getCartDetails();
    } else {
      updateCartCount(0);
    }
  }, [triedLogin, uniqueToken]);
  //
  const logoutIndicateFunction = () => {
    router.push("/online");
    setTriedLogin(false);
    localStorage.removeItem("token");
    localStorage.removeItem("lgd_un");
    setIsLoggedIn(false);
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
      header: "PRODUCTS (ONLINE)",
      link: "/online/shop",
      media: "sm-md",
    },
    { id: 3, header: "PRODUCTS (ON REQUEST)", link: "", media: "sm-md" },
    { id: 4, header: "OUR BRANDS", link: "/online/our-brands", media: "sm-md" },
    { id: 5, header: "ABOUT US", link: "/online/about-us", media: "sm-md" },
    { id: 6, header: "CONTACT US", link: "/online/contact-us", media: "sm-md" },
    { id: 7, header: "MY ACCOUNT", link: "/online/user-profile", media: "sm" },
    { id: 8, header: "CART", link: "/online/cart", media: "sm" },
  ];
  //
  const profileArray = [
    {
      id: 1,
      header: "PROFILE",
      link: "/online/user-profile",
      icon: <HiOutlineUserCircle />,
    },
    {
      id: 2,
      header: "ADDRESS",
      link: "/online/our-brands",
      icon: <FaRegAddressCard />,
    },
    {
      id: 4,
      header: uniqueToken ? "Log Out" : "Log In",
      link: "",
      onClickFunction: () => {
        uniqueToken ? logoutIndicateFunction() : setTriedLogin(true);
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
  //
  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropDown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);
  return (
    <>
      {/* {showDropDown && <HeaderDrop />} */}
      <Box
        as="header"
        bg="#fff"
        color="#000"
        py={4}
        px={isLargerThan1536 ? styles.paddings.xlarge : "10px"}
        style={headerStyle}
      >
        <Flex align="center" justify="space-between">
          {isDesktop ? (
            <>
              <styles.styledElements.FlexContainer width="fit-content">
                <Link href="/online">
                  <img
                    src="/assets/images/logo/logo.png"
                    style={styles.logostyle}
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
                <Grid
                  display="flex"
                  flexDirection="row"
                  align="center"
                  gap={14}
                  width="77.84%"
                  justifyContent="right"
                >
                  {headerArray
                    ?.filter((item) => item.media === "sm-md")
                    ?.map((item, i) => (
                      <Link key={i} style={iconStyle} href={item.link}>
                        <div
                          className={`hover:text-teal-400 
              ${pathname === item.link ? "text-teal-400" : ""}
              `}
                        >
                          {item.header}
                        </div>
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
                        {pathname?.includes("shop") && (
                        <FaSearch
                          style={{
                            ...styles.iconStyle.headerIconsStyle,
                            fontSize: "22px",
                          }}
                        />
                      )}
                      </Box>
                    )}
                  </Grid>
                
              </Grid>
              <Flex align="center" gap={2}>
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
                    <IoMdCart style={styles.iconStyle.headerIconsStyle} />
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
              </Flex>
            </>
          ) : (
            <>
              <IconButton
                aria-label="Open menu"
                icon={<FaBars />}
                onClick={onLeftOpen}
                variant="outline"
                colorScheme="teal"
              />

              <Flex align="center" gap={2}>
                <Box
                  as="button"
                  onClick={onRightOpen}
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
                  <MdFilterListAlt style={styles.iconStyle.headerIconsStyle} />
                </Box>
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
                    <IoMdCart style={styles.iconStyle.headerIconsStyle} />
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
              </Flex>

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
                    <Stack spacing={4}>
                      {headerArray.map((item, i) => (
                        <Link
                          key={i}
                          onClick={() => {
                            onLeftClose();
                          }}
                          href={item.link}
                        >
                          <div
                            className={`hover:text-teal-400 
                     ${pathname === item.link && "text-teal-400"}
                     `}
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
                  <styles.styledElements.FlexContainer
                    width="auto"
                    p={styles.paddings.large}
                    fldir="column"
                    br={styles.radius.medium}
                    gap="20px"
                    height="fit-content"
                    position="sticky"
                    // top="100px"
                  >
                    {/* search */}
                    <input
                      type="text"
                      placeholder="Search for a product"
                      style={{
                        width: "100%",
                        padding: "10px",
                        border: `1px solid ${styles.colors.black[200]}`,
                        borderRadius: `${styles.radius.small}`,
                        fontSize: "13px",
                      }}
                    />
                    {/* price */}
                    <styles.styledElements.FlexContainer
                      fldir="column"
                      gap="5px"
                    >
                      <h4 style={styles.textStyles.paragraphStyles}>PRICE</h4>
                      <styles.styledElements.FlexContainer ai="center">
                        <RangeSlider
                          defaultValue={selectedFilters?.[0]?.price}
                          min={0}
                          max={100}
                          step={1}
                          onChange={(val) => handlePriceChange(val)}
                        >
                          <RangeSliderTrack bg={styles.colors.blue[200]}>
                            <RangeSliderFilledTrack
                              bg={styles.colors.blue[200]}
                            />
                          </RangeSliderTrack>
                          <RangeSliderThumb boxSize={8} index={0}>
                            <span
                              style={{ fontSize: "10px", fontWeight: "bold" }}
                            >
                              {selectedFilters?.[0]?.price?.[0]}
                            </span>
                          </RangeSliderThumb>
                          <RangeSliderThumb boxSize={8} index={1}>
                            <span
                              style={{ fontSize: "10px", fontWeight: "bold" }}
                            >
                              {selectedFilters?.[0]?.price?.[1]}
                            </span>
                          </RangeSliderThumb>
                        </RangeSlider>
                      </styles.styledElements.FlexContainer>
                    </styles.styledElements.FlexContainer>
                    {/* color */}
                    <styles.styledElements.FlexContainer
                      fldir="column"
                      style={{ borderTop: "1px solid lightgrey" }}
                      gap="5px"
                    >
                      <h4
                        style={{
                          ...styles.textStyles.paragraphStyles,
                          marginTop: "5px",
                        }}
                      >
                        COLOR
                      </h4>
                      <styles.styledElements.FlexContainer
                        fldir="column"
                        style={{ maxHeight: "200px", overflowY: "scroll" }}
                      >
                        {colors?.map((item, index) => {
                          return (
                            <styles.styledElements.FlexContainer
                              ai="center"
                              key={index}
                            >
                              <div
                                style={{
                                  width: "20px",
                                  height: "20px",
                                  backgroundColor: item?.hexcode,
                                  borderRadius: "30%",
                                  margin: "5px",
                                  cursor: "pointer",
                                  boxShadow:
                                    "5px 5px 15px #d9d9d9, -5px -5px 15px #ffffff",
                                }}
                              />
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  width: "100%",
                                }}
                              >
                                <p style={{ fontSize: "12px" }}>
                                  {item?.color}
                                </p>
                                <Checkbox
                                  style={{ marginRight: "10px" }}
                                  name="color"
                                  id={item?.color}
                                  onChange={handleCheckboxChange}
                                ></Checkbox>
                              </div>
                            </styles.styledElements.FlexContainer>
                          );
                        })}
                      </styles.styledElements.FlexContainer>
                    </styles.styledElements.FlexContainer>
                    {/* packing */}
                    <styles.styledElements.FlexContainer
                      fldir="column"
                      style={{ borderTop: "1px solid lightgrey" }}
                      gap="5px"
                    >
                      <h4
                        style={{
                          ...styles.textStyles.paragraphStyles,
                          marginTop: "5px",
                        }}
                      >
                        PACKING
                      </h4>
                      <styles.styledElements.FlexContainer
                        fldir="column"
                        gap="10px"
                        style={{ maxHeight: "200px", overflowY: "scroll" }}
                      >
                        {packing?.map((item, index) => {
                          return (
                            <styles.styledElements.FlexContainer
                              ai="center"
                              key={index}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  width: "100%",
                                }}
                              >
                                <p
                                  style={{
                                    fontSize: "12px",
                                    display: "flex",
                                    gap: "5px",
                                    alignItems: "center",
                                  }}
                                >
                                  <FiPackage />
                                  {item?.packing}
                                </p>
                                <Checkbox
                                  style={{ marginRight: "10px" }}
                                  name="packing"
                                  id={item?.packing}
                                  onChange={handleCheckboxChange}
                                ></Checkbox>
                              </div>
                            </styles.styledElements.FlexContainer>
                          );
                        })}
                      </styles.styledElements.FlexContainer>
                    </styles.styledElements.FlexContainer>
                    <div
                      className="StyledButtonHeader"
                      onClick={handleApplyFilterClick}
                    >
                      Apply Filters
                      <CiFilter style={{ fontSize: "20px" }} />
                    </div>
                  </styles.styledElements.FlexContainer>

                  {/* </DrawerBody> */}
                </DrawerContent>
              </Drawer>
            </>
          )}
        </Flex>
      </Box>
    </>
  );
};

export default ResponsiveHeader;
