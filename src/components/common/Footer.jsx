"use client";
import React from "react";
import {
  Flex,
  Image,
  Text,
  Heading,
  useMediaQuery,
  Box,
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
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const footerHeadingStyle = {
  color: styles.colors.black[400],
  fontWeight: "500",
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
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");

  return (
    <div style={footerContainerStyle}>
      <div className="md:flex md:flex-row px-10">
        {isLargerThan768 && (
          <Flex
            direction="column"
            alignItems="start"
            gap="20px"
            className="w-4/12"
          >
            <Image src="/assets/images/logo/logo.png" style={footerLogoStyle} />
            <List
              style={footerParaStyles}
              fontSize={isLargerThan1024 ? "14px" : "11px"}
            >
              <ListItem>
                <Link
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    color: "#6482AD",
                  }}
                  href="/online/terms"
                  isExternal
                >
                  {/* <IoIosLink style={{ color: "#5F6F65" }} /> */}
                  Terms and conditions
                </Link>
              </ListItem>
              <ListItem>
                <Link
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    color: "#6482AD",
                  }}
                  href="/online/privacy"
                  isExternal
                >
                  {/* <IoIosLink style={{ color: "#5F6F65" }} /> */}
                  Privacy Policy
                </Link>
              </ListItem>

            </List>
          </Flex>
        )}
        <div className="md:w-8/12">
          <FooterColumns isLargerThan1024={isLargerThan1024} />

        </div>
      </div>
    </div>
  );
};

const FooterColumns = ({ isLargerThan1024 }) => {
  return (
    <div className="flex flex-col  sm:flex-row justify-between  gap-6 ">
      <Box>
        <Heading
          style={footerHeadingStyle}
          fontSize={isLargerThan1024 ? "20px" : "16px"}
        >
          USEFUL LINKS
        </Heading>
        <List
          style={footerParaStyles}
          fontSize={isLargerThan1024 ? "14px" : "11px"}
        >
          <ListItem>
            <Link
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                color: "#6482AD",
              }}
              href="https://www.youtube.com/watch?v=5v2uiYLLQLw"
              isExternal
            >
              <IoIosLink style={{ color: "#5F6F65" }} />
              Triton Middle East LLC. Cover
            </Link>
          </ListItem>
          <ListItem>
            <Link
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                color: "#6482AD",
              }}
              href="https://www.youtube.com/watch?v=A7iQUlAOEXU"
              isExternal
            >
              <IoIosLink style={{ color: "#5F6F65" }} />
              Triton Middle East LLC.
            </Link>
          </ListItem>
        </List>
      </Box>

      <Box>
        <Heading
          style={footerHeadingStyle}
          fontSize={isLargerThan1024 ? "20px" : "16px"}
        >
          CONTACT INFO
        </Heading>
        <List
          style={footerParaStyles}
          fontSize={isLargerThan1024 ? "14px" : "11px"}
        >
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href="https://maps.app.goo.gl/nvphCSwccnJZfH6i9"
              isExternal
            >
              <IoLocationOutline style={{ color: "#387F39" }} />
              UMM AL QUWAIN
            </Link>
          </ListItem>
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href=""
              isExternal
            >
              <MdLocalPhone style={{ color: "#5F6F65" }} />
              06 76 72327
            </Link>
          </ListItem>
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href="mailto:"
              isExternal
            >
              <TfiEmail
                style={{
                  color: "#522258",
                }}
              />
              info@skymat.co
            </Link>
          </ListItem>
        </List>
      </Box>
      <Box>
        <Heading
          style={footerHeadingStyle}
          fontSize={isLargerThan1024 ? "20px" : "16px"}
        >
          CONNECT WITH US
        </Heading>
        <List
          style={footerParaStyles}
          fontSize={isLargerThan1024 ? "14px" : "11px"}
        >
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href="https://www.facebook.com"
              isExternal
            >
              <FaFacebookF style={{ color: "#1877F2" }} />
              Facebook
            </Link>
          </ListItem>
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href="whatsapp://"
              isExternal
            >
              <FaWhatsapp style={{ color: "#25D366" }} />
              WhatsApp
            </Link>
          </ListItem>
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href="https://www.instagram.com"
              isExternal
            >
              <FaInstagram
                style={{
                  color: "#fff",
                  borderRadius: "2px",
                  background: "rgb(249,206,52)",
                  background:
                    "linear-gradient(84deg, rgba(249,206,52,1) 0%, rgba(239,52,119,1) 55%, rgba(98,40,215,1) 100%)",
                }}
              />
              Instagram
            </Link>
          </ListItem>
        </List>
      </Box>
    </div>
  );
};

export default Footer;
