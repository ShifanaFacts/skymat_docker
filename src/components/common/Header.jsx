"use client";
import { useState } from "react";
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
  Link,
  position,
} from "@chakra-ui/react";
import { FaBars } from "react-icons/fa";
import { RiArrowDropDownLine } from "react-icons/ri";
import { IoMdCart } from "react-icons/io";
import { MdFilterListAlt } from "react-icons/md";
import { HiOutlineUserCircle } from "react-icons/hi2";
import styles from "@/styles/styles";
import { useRouter } from "next/navigation";
import { useMediaQuery } from "@chakra-ui/react";
import HeaderDrop from "@/components/common/HeaderDrop";
import { useCartContext } from "@/contexts/CartContext";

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

const StyledButton = styled.button`
  display: flex;
  gap: 10px;
  justify-content: center;
  align-items: center;
  color: #fff;
  font-size: 14px;
  border-radius: 5px;
  outline: none;
  border: none;
  padding: 10px 20px;
  transition: background-color 0.5s ease-in-out;
  background: rgb(8, 113, 184);
  background: linear-gradient(
    90deg,
    rgba(8, 113, 184, 0.9052871148459384) 40%,
    rgba(86, 61, 145, 0.9248949579831933) 61%
  );

  &:hover {
    background: rgb(86, 61, 145);
    background: linear-gradient(
      90deg,
      rgba(86, 61, 145, 1) 21%,
      rgba(8, 113, 184, 0.9052871148459384) 73%
    );
  }
`;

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

  const isDesktop = useBreakpointValue({ base: false, md: true });
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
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
  // const [showDropDown, setShowDropDown] = useState(false);

  const router = useRouter();

  // context
  const { cartCount, updateCartCount } = useCartContext();

  // context
  const { productFilter, updateFilter } = useFilterContext();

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

  return (
    <>
      {/* {showDropDown && <HeaderDrop />} */}
      <Box
        as="header"
        bg="#fff"
        color="#000"
        py={4}
        px={isLargerThan576 ? styles.paddings.xlarge : "10px"}
        style={headerStyle}
      >
        <Flex align="center" justify="space-between">
          {isDesktop ? (
            <>
              <styles.styledElements.FlexContainer width="fit-content">
                <img
                  src="/assets/images/logo/logo.png"
                  style={styles.logostyle}
                />
              </styles.styledElements.FlexContainer>
              <Flex align="center" gap={14}>
                <Link
                  style={iconStyle}
                  onClick={() => {
                    router.push("/online");
                  }}
                  _hover={{
                    textDecoration: "none",
                    color: "teal.300",
                    cursor: "pointer",
                  }}
                >
                  HOME
                  {/* <RiArrowDropDownLine /> */}
                </Link>
                <Link
                  style={iconStyle}
                  onClick={(e) => {
                    router.push("/online/shop");
                  }}
                  _hover={{
                    textDecoration: "none",
                    color: "teal.300",
                    cursor: "pointer",
                  }}
                >
                  PRODUCTS (ONLINE)
                  {/* <RiArrowDropDownLine /> */}
                </Link>
                <Link
                  style={iconStyle}
                  _hover={{
                    textDecoration: "none",
                    color: "teal.300",
                    cursor: "pointer",
                  }}
                  onClick={(e) => {
                    router.push("/online/shop");
                  }}
                >
                  PRODUCTS (ON REQUEST)
                  {/* <RiArrowDropDownLine /> */}
                </Link>
                <Link
                  style={iconStyle}
                  _hover={{
                    textDecoration: "none",
                    color: "teal.300",
                    cursor: "pointer",
                  }}
                  onClick={(e) => {
                    router.push("/online/our-brands");
                  }}
                >
                  OUR BRANDS
                  {/* <RiArrowDropDownLine /> */}
                </Link>
                <Link
                  style={iconStyle}
                  _hover={{
                    textDecoration: "none",
                    color: "teal.300",
                    cursor: "pointer",
                  }}
                  onClick={(e) => {
                    router.push("/online/about-us");
                  }}
                >
                  ABOUT US
                  {/* <RiArrowDropDownLine /> */}
                </Link>
                <Link
                  style={iconStyle}
                  onClick={(e) => {
                    router.push("/online/contact-us");
                  }}
                  _hover={{
                    textDecoration: "none",
                    color: "teal.300",
                    cursor: "pointer",
                  }}
                >
                  CONTACT US
                  {/* <RiArrowDropDownLine /> */}
                </Link>
              </Flex>
              <Flex align="center" gap={2}>
                <Box
                  as="button"
                  onClick={() => router.push("/online/cart")}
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
                  <IoMdCart style={styles.iconStyle.headerIconsStyle} />
                  <span style={{ marginLeft: "5px" }}>{cartCount}</span>
                </Box>
                <Box
                  as="button"
                  onClick={() => router.push("/online/user-profile")}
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
                  <HiOutlineUserCircle
                    style={styles.iconStyle.headerIconsStyle}
                  />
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

              <Flex align="center" gap={2} >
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
                <Box
                  as="button"
                  onClick={() => router.push("/online/cart")}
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
                  <IoMdCart style={styles.iconStyle.headerIconsStyle} />
                  <span style={{ marginLeft: "5px" }}>{cartCount}</span>
                </Box>

                <Box
                  as="button"
                  onClick={() => router.push("/online/user-profile")}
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
                  <HiOutlineUserCircle
                    style={styles.iconStyle.headerIconsStyle}
                  />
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
                      <Link
                        onClick={() => {
                          onLeftClose();
                          router.push("/online");
                        }}
                      >
                        HOME
                      </Link>
                      <Link
                        onClick={() => {
                          onLeftClose();
                          router.push("/online/shop");
                        }}
                      >
                        PRODUCTS (ONLINE)
                      </Link>
                      <Link
                        onClick={() => {
                          onLeftClose();
                          router.push("/online/shop");
                        }}
                      >
                        PRODUCTS (ON REQUEST)
                      </Link>
                      <Link
                        onClick={() => {
                          onLeftClose();
                          router.push("/online/about-us");
                        }}
                      >
                        ABOUT US
                      </Link>
                      <Link
                        onClick={() => {
                          onLeftClose();
                          router.push("/online/contact-us");
                        }}
                      >
                        CONTACT US
                      </Link>
                      <Link
                        onClick={() => {
                          onLeftClose();
                          router.push("/online/user-profile");
                        }}
                      >
                        MY ACCOUNT
                      </Link>
                      <Link
                        onClick={() => {
                          onLeftClose();
                          router.push("/online/cart");
                        }}
                      >
                        CART
                      </Link>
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
                    <StyledButton onClick={handleApplyFilterClick}>
                      Apply Filters
                      <CiFilter style={{ fontSize: "20px" }} />
                    </StyledButton>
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
