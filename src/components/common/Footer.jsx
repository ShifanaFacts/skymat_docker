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
} from "@chakra-ui/react";

import { FaLinkedin } from "react-icons/fa";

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
  // border: "1px solid lightgrey",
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
  gap: "12px", // Reduced gap for better spacing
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

const Footer = () => {
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");

  return (
    <div style={footerContainerStyle}>
      <div className="md:flex md:flex-row px-2 md:px-10">
        {isLargerThan768 && (
          <Flex
            direction="column"
            alignItems="start"
            gap="20px"
            className="w-4/12"
          >
            <Image src="/assets/images/logo/logo.jpg" style={footerLogoStyle} />
            <List
              style={footerParaStyles}
              fontSize={isLargerThan1024 ? "14px" : "12px"}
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
                  Terms and Conditions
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
                  Privacy Policy
                </Link>
              </ListItem>
            </List>
            <div style={{ display: "flex", justifyContent: "start" }}>
              {/* copyright */}

              <p style={{ color: "#5F6F65", fontSize: "14px" }}>
                © 2025 Skymat Building Materials Trading LLC. All rights
                reserved.
              </p>

              {/* social media icons */}
            </div>
          </Flex>
        )}
        <div className="md:w-8/12">
          <FooterColumns
            isLargerThan1024={isLargerThan1024}
            isLargerThan480={isLargerThan480}
          />
        </div>
      </div>
    </div>
  );
};

const FooterColumns = ({ isLargerThan1024, isLargerThan480 }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between gap-6">
      {/* <Box>
        <Heading
          style={footerHeadingStyle}
          fontSize={isLargerThan1024 ? "20px" : "16px"}
        >
          CONTACT INFO
        </Heading>
        <List style={footerParaStyles} fontSize={isLargerThan1024 ? "14px" : "12px"}>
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
              <TfiEmail style={{ color: "#522258" }} />
              info@skymat.co
            </Link>
          </ListItem>
        </List>
      </Box> */}
      <Box>
        <Heading
          style={footerHeadingStyle}
          fontSize={isLargerThan1024 ? "20px" : "16px"}
        >
          CONTACT INFO
        </Heading>
        <List
          style={footerParaStyles}
          fontSize={isLargerThan1024 ? "14px" : "12px"}
        >
          {/* Head office Address */}
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href="https://maps.app.goo.gl/nvphCSwccnJZfH6i9"
              isExternal
            >
              <IoLocationOutline style={{ color: "#387F39" }} />
              Head office: P.O Box 3350, New Industrial Area, Umm Al Thoub,{" "}
              <br />
              Umm Al Quwain, United Arab Emirates.
            </Link>
          </ListItem>

          {/* Sharjah Branch Address */}
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href="https://maps.app.goo.gl/3dB6uLz6beUHakjz7" // Change to relevant link for Sharjah if needed
              isExternal
            >
              <IoLocationOutline style={{ color: "#387F39" }} />
              Sharjah Branch: P.O Box 3350, B14 WH1/2, MAG Logistics Park,
              Industrial Area 18, Maleha Road,
              <br />
              Sharjah, United Arab Emirates.
            </Link>
          </ListItem>

          {/* Phone number (same for both locations) */}
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href="tel:+06067672327" // Use the full phone number format for calling
              isExternal
            >
              <MdLocalPhone style={{ color: "#5F6F65" }} />
              06 76 72327
            </Link>
          </ListItem>

          {/* Email address */}
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href="mailto:info@skymat.co"
              isExternal
            >
              <TfiEmail style={{ color: "#522258" }} />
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
          fontSize={isLargerThan1024 ? "14px" : "12px"}
        >
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href="https://www.facebook.com/skymatbmtllc/"
              isExternal
            >
              <FaFacebookF style={{ color: "#1877F2" }} />
              Facebook
            </Link>
          </ListItem>
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href="https://wa.me/97165245067"
              isExternal
            >
              <FaWhatsapp style={{ color: "#25D366" }} />
              WhatsApp
            </Link>
          </ListItem>
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href="https://www.instagram.com/skymat_bmtllc/"
              isExternal
            >
              <FaInstagram
                style={{
                  color: "#fff",
                  borderRadius: "3px",
                  background: "rgb(249,206,52)",
                  background:
                    "linear-gradient(84deg, rgba(249,206,52,1) 0%, rgba(239,52,119,1) 70%, rgba(55,20,151,1) 100%)",
                  padding: "0px",
                }}
              />
              Instagram
            </Link>
          </ListItem>
          <ListItem>
            <Link
              style={{ display: "flex", gap: "10px", alignItems: "center" }}
              href="https://www.linkedin.com/company/skymat-building-materials-trading-l-l-c/"
              isExternal
            >
              <FaLinkedin style={{ color: "#1877F2" }} />
              LinkedIn
            </Link>
          </ListItem>
        </List>
      </Box>

      {/* Add Terms and Conditions in mobile view */}
      {!isLargerThan480 && (
        <>
          <Box>
            <List
              style={footerParaStyles}
              fontSize={isLargerThan1024 ? "14px" : "12px"}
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
                  Terms and Conditions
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
                  Privacy Policy
                </Link>
              </ListItem>
            </List>
          </Box>
          <div style={{ display: "flex", justifyContent: "center" }}>
            {/* copyright */}

            <p style={{ color: "#5F6F65", fontSize: "10px" }}>
              © 2025 Skymat Building Materials Trading LLC. All rights reserved.
            </p>

            {/* social media icons */}
          </div>
        </>
      )}
    </div>
  );
};

export default Footer;
