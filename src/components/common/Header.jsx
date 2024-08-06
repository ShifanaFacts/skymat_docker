"use client";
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
} from "@chakra-ui/react";
import { FaBars } from "react-icons/fa";
import { RiArrowDropDownLine } from "react-icons/ri";
import { CiShoppingCart } from "react-icons/ci";
import { HiOutlineUserCircle } from "react-icons/hi2";
import styles from "@/styles/styles";
import { useRouter } from "next/navigation";
import { useMediaQuery } from "@chakra-ui/react";

const iconStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
};

const headerStyle = {
    borderBottom: "1px solid #cecece",
    position: "sticky",
    top: -1,
    zIndex: 1000
};

const ResponsiveHeader = () => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const isDesktop = useBreakpointValue({ base: false, md: true });
    const [isLargerThan576] = useMediaQuery('(min-width: 576px)');

    const router = useRouter();

    // functions
    const handleNavClick = (e) => {
        e.preventDefault();
        const theRoute = e.target.innerText;
        theRoute !== "Home" ? router.push(theRoute?.toLowerCase()) : router.push('/')

    };

    return (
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
                                onClick={(e) => {
                                    handleNavClick(e)
                                }}
                                _hover={{ textDecoration: "none", color: "teal.300" }}
                            >
                                Home
                                <RiArrowDropDownLine />
                            </Link>
                            <Link
                                style={iconStyle}
                                onClick={(e) => {
                                    handleNavClick(e)
                                }}
                                _hover={{ textDecoration: "none", color: "teal.300" }}
                            >
                                Categories
                                <RiArrowDropDownLine />
                            </Link>
                            <Link
                                style={iconStyle}
                                onClick={(e) => {
                                    handleNavClick(e)
                                }}
                                _hover={{ textDecoration: "none", color: "teal.300" }}
                            >
                                Subcategories
                                <RiArrowDropDownLine />
                            </Link>
                            <Link
                                style={iconStyle}
                                onClick={(e) => {
                                    handleNavClick(e)
                                }}
                                _hover={{ textDecoration: "none", color: "teal.300" }}
                            >
                                Dummy
                                <RiArrowDropDownLine />
                            </Link>
                        </Flex>
                        <Flex align="center" gap={3}>
                            <HiOutlineUserCircle style={styles.iconStyle.headerIconsStyle} onClick={() => router.push('/user-profile')} />

                            <CiShoppingCart style={styles.iconStyle.headerIconsStyle} onClick={() => router.push('/cart')} />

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

                        <Drawer placement="left" onClose={onClose} isOpen={isOpen}>
                            <DrawerOverlay />
                            <DrawerContent>
                                <DrawerCloseButton />
                                <DrawerHeader>Menu</DrawerHeader>
                                <DrawerBody>
                                    <Stack spacing={4}>
                                        <Link onClick={() => {
                                            onClose();
                                            router.push('/');
                                        }}>
                                            Home
                                        </Link>
                                        <Link onClick={onClose}>
                                            About
                                        </Link>
                                        <Link onClick={() => {
                                            onClose();
                                            router.push('/user-profile');
                                        }}>
                                            Profile
                                        </Link>
                                        <Link onClick={() => {
                                            onClose();
                                            router.push('/cart');
                                        }}>
                                            Cart
                                        </Link>
                                    </Stack>
                                </DrawerBody>
                            </DrawerContent>
                        </Drawer>
                    </>
                )}
            </Flex>
        </Box >
    );
};

export default ResponsiveHeader;
