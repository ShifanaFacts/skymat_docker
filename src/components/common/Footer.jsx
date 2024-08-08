"use client";
import React from "react";
import {
  Box,
  Flex,
  Image,
  Text,
  Heading,
  useMediaQuery,
  VStack,
  List,
  ListItem,
  Link,
  textDecoration,
} from "@chakra-ui/react";

import styles from "@/styles/styles";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";
import { IoLocationOutline } from "react-icons/io5";
import { MdLocalPhone } from "react-icons/md";
import { IoIosLink } from "react-icons/io";


const footerLogoStyle = {
  width: "200px",
  border: "1px solid lightgrey",
  borderRadius: "5px",
};

const footerContainerStyle = {
  borderTop: `1px solid ${styles.colors.black[100]}`,
  padding: "40px 0",
  backgroundColor: styles.colors.gray[50],
};

const footerParaStyles = {
  color: styles.colors.black[400],
  fontWeight: "500",
  fontSize: "14px",
  display: "flex",
  flexDirection: "column",
  gap: "20px"
};

const footerHeadingStyle = {
  color: styles.colors.black[400],
  fontWeight: "500",
  fontSize: "20px",
  marginBottom: "10px",
  textDecoration: "none",
  textUnderlineOffset: "4px",
  textDecorationColor: styles.colors.blue[200],
  letterSpacing: "1px",
};

const footerCardStyle = {
  // boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
  padding: styles.paddings.small,
  borderRadius: styles.radius.small,
};

const Footer = () => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  return (
    <Box style={footerContainerStyle}>
      <Flex
        direction="row"
        justify="space-between"
        align="flex-start"
        px={isLargerThan576 ? "24px" : "16px"}
        // py="24px"
        gap={isLargerThan576 ? "20px" : "40px"}
      >
        <Flex direction="column" alignItems="start" gap="20px">
          <Image src="/assets/images/logo/logo.png" style={footerLogoStyle} />
          {/* <Text style={{
            fontSize: "14px",
            color: styles.colors.black[400],
            lineHeight: "24px",
            textAlign: "justify"
          }}>
            SKYMAT is the sole agent and stockist marketing channel for Tritosil
            Sealants for the regions covering Africa, Middle East and Southeast
            Asia.
          </Text> */}
        </Flex>
        <FooterColumns isLargerThan576={isLargerThan576} />
      </Flex>
    </Box>
  );
};

const FooterColumns = ({ isLargerThan576 }) => {
  const footerBottonStyle = {};

  return (
    <Flex
      direction={isLargerThan576 ? "row" : "column"}
      justify="space-between"
      flex="2"
      gap="40px"
      width="100%"
      // marginTop={isLargerThan576 ? "40px" : "20px"}
      style={footerBottonStyle}
    >
      <VStack
        align="flex-start"
        spacing={2}
        minW="250px"
        style={footerCardStyle}
      >
        <Heading style={footerHeadingStyle}>USEFUL LINKS</Heading>
        <List style={footerParaStyles}>
          <ListItem>
            <Link style={{ display: "flex", gap: "10px", alignItems: "center",color:"#6482AD" }} href="https://www.youtube.com/watch?v=5v2uiYLLQLw" isExternal>
              <IoIosLink style={{ color: "#5F6F65" }} />
              Triton Middle East LLC. Cover
            </Link>
          </ListItem>
          <ListItem>
            <Link style={{ display: "flex", gap: "10px", alignItems: "center",color:"#6482AD" }} href="https://www.youtube.com/watch?v=A7iQUlAOEXU" isExternal>
              <IoIosLink style={{ color: "#5F6F65" }} />
              Triton Middle East LLC.
            </Link>
          </ListItem>
        </List>
      </VStack>
      <VStack
        align="flex-start"
        spacing={2}
        minW="250px"
        style={footerCardStyle}
      >
        <Heading style={footerHeadingStyle}>CONTACT INFO</Heading>
        <List style={footerParaStyles}>
          <ListItem>
            <Link style={{ display: "flex", gap: "10px", alignItems: "center" }} href="https://maps.app.goo.gl/nvphCSwccnJZfH6i9" isExternal>
              <IoLocationOutline style={{ color: "#387F39" }} />
              UMM AL QUWAIN
            </Link>
          </ListItem>
          <ListItem>
            <Link style={{ display: "flex", gap: "10px", alignItems: "center" }} href="" isExternal>
              <MdLocalPhone style={{ color: "#5F6F65" }} />
              06 76 72327
            </Link>
          </ListItem>
          <ListItem>
            <Link style={{ display: "flex", gap: "10px", alignItems: "center" }} href="mailto:" isExternal>
              <TfiEmail style={{
                color: "#522258"
              }} />
              info@skymat.co
            </Link>
          </ListItem>
        </List>
      </VStack>
      <VStack
        align="flex-start"
        spacing={2}
        minW="250px"
        style={footerCardStyle}
      >
        <Heading style={footerHeadingStyle}>CONNECT WITH US</Heading>
        <List style={footerParaStyles}>
          <ListItem>
            <Link style={{ display: "flex", gap: "10px", alignItems: "center" }} href="https://www.facebook.com" isExternal>
              <FaFacebookF style={{ color: "#1877F2" }} />
              Facebook
            </Link>
          </ListItem>
          <ListItem>
            <Link style={{ display: "flex", gap: "10px", alignItems: "center" }} href="whatsapp://" isExternal>
              <FaWhatsapp style={{ color: "#25D366" }} />
              WhatsApp
            </Link>
          </ListItem>
          <ListItem>
            <Link style={{ display: "flex", gap: "10px", alignItems: "center" }} href="https://www.instagram.com" isExternal>
              <FaInstagram style={{
                color: "#fff",
                borderRadius: '2px',
                background: "rgb(249,206,52)",
                background: "linear-gradient(84deg, rgba(249,206,52,1) 0%, rgba(239,52,119,1) 55%, rgba(98,40,215,1) 100%)"

              }} />
              Instagram
            </Link>
          </ListItem>
        </List>
      </VStack>
    </Flex>
  );
};

export default Footer;
