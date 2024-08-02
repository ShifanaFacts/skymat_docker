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
    Button,
    Link,
    position,
} from "@chakra-ui/react";
import { FaBars } from "react-icons/fa";
import { RiArrowDropDownLine } from "react-icons/ri";
import { FaCartShopping } from "react-icons/fa6";
import { FaUserAlt } from "react-icons/fa";
import styles from "@/styles/styles";
import { color } from "framer-motion";

const iconStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
};

const headerIcons = {
    fontSize: "20px",
    cursor: "pointer",
    color: styles.colors.black[500]
}

const headerStyle = {
    borderBottom: "1px solid #cecece",
    position: "sticky",
    top: 0
};

const ResponsiveHeader = () => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const isDesktop = useBreakpointValue({ base: false, md: true });

    return (
        <Box as="header" bg="#fff" color="#000" py={4} px={styles.paddings.xlarge} style={headerStyle}>
            <Flex align="center" justify="space-between">
                {isDesktop ? (
                    <>
                        <styles.styledElements.FlexContainer>
                            <img src="/assets/images/logo/logo.png" style={styles.logostyle}/>
                        </styles.styledElements.FlexContainer>
                        <Flex align="center" gap={14}>
                            <Link
                                style={iconStyle}
                                href="/"
                                _hover={{ textDecoration: "none", color: "teal.300" }}
                            >
                                Home
                                <RiArrowDropDownLine />
                            </Link>
                            <Link
                                style={iconStyle}
                                href="/about"
                                _hover={{ textDecoration: "none", color: "teal.300" }}
                            >
                                Categories
                                <RiArrowDropDownLine />
                            </Link>
                            <Link
                                style={iconStyle}
                                href="/services"
                                _hover={{ textDecoration: "none", color: "teal.300" }}
                            >
                                Subcategories
                                <RiArrowDropDownLine />
                            </Link>
                            <Link
                                style={iconStyle}
                                href="/contact"
                                _hover={{ textDecoration: "none", color: "teal.300" }}
                            >
                                Dummy
                                <RiArrowDropDownLine />
                            </Link>
                        </Flex>
                        <Flex align="center" gap={8}>
                            <FaUserAlt style={headerIcons} />
                            <FaCartShopping style={headerIcons} />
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

                        <Drawer placement="top" onClose={onClose} isOpen={isOpen}>
                            <DrawerOverlay />
                            <DrawerContent>
                                <DrawerCloseButton />
                                <DrawerHeader>Menu</DrawerHeader>
                                <DrawerBody>
                                    <Stack spacing={4}>
                                        <Link href="/" onClick={onClose}>
                                            Home
                                        </Link>
                                        <Link href="/about" onClick={onClose}>
                                            About
                                        </Link>
                                        <Link href="/services" onClick={onClose}>
                                            Services
                                        </Link>
                                        <Link href="/contact" onClick={onClose}>
                                            Contact
                                        </Link>
                                    </Stack>
                                </DrawerBody>
                            </DrawerContent>
                        </Drawer>
                    </>
                )}
            </Flex>
        </Box>
    );
};

export default ResponsiveHeader;
