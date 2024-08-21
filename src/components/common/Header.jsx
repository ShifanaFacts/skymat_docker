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
import { HiOutlineUserCircle } from "react-icons/hi2";
import styles from "@/styles/styles";
import { useRouter } from "next/navigation";
import { useMediaQuery } from "@chakra-ui/react";
import HeaderDrop from "@/components/common/HeaderDrop";
import { useCartContext } from "@/contexts/CartContext";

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
  const { isOpen, onOpen, onClose } = useDisclosure();
  const isDesktop = useBreakpointValue({ base: false, md: true });
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  // const [showDropDown, setShowDropDown] = useState(false);

  const router = useRouter();

  // context
  const { cartCount, updateCartCount } = useCartContext();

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
                onClick={onOpen}
                variant="outline"
                colorScheme="teal"
              />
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

              <Drawer placement="left" onClose={onClose} isOpen={isOpen}>
                <DrawerOverlay />
                <DrawerContent>
                  <DrawerCloseButton />
                  <DrawerHeader>Menu</DrawerHeader>
                  <DrawerBody>
                    <Stack spacing={4}>
                      <Link
                        onClick={() => {
                          onClose();
                          router.push("/online");
                        }}
                      >
                        HOME
                      </Link>
                      <Link
                        onClick={() => {
                          onClose();
                          router.push("/online/shop");
                        }}
                      >
                        PRODUCTS (ONLINE)
                      </Link>
                      <Link
                        onClick={() => {
                          onClose();
                          router.push("/online/shop");
                        }}
                      >
                        PRODUCTS (ON REQUEST)
                      </Link>
                      <Link
                        onClick={() => {
                          onClose();
                          router.push("/online/about-us");
                        }}
                      >
                        ABOUT US
                      </Link>
                      <Link
                        onClick={() => {
                          onClose();
                          router.push("/online/contact-us");
                        }}
                      >
                        CONTACT US
                      </Link>
                      <Link
                        onClick={() => {
                          onClose();
                          router.push("/online/user-profile");
                        }}
                      >
                        MY ACCOUNT
                      </Link>
                      <Link
                        onClick={() => {
                          onClose();
                          router.push("/online/cart");
                        }}
                      >
                        CART
                      </Link>
                    </Stack>
                  </DrawerBody>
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
