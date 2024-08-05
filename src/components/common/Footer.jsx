"use client";
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";

// custom styles
const footerLogoStyle = {
  width: "200px",
};

const footerContainerStyle = {
  borderTop: `1px solid ${styles.colors.black[100]}`,
  bottom:0
};

const footerParaStyles = {
  color: styles.colors.black[400],
  fontWeight: "500",
  fontSize: "14px",
};

const footerHeadingStyle = {
  color: styles.colors.black[400],
};

const Footer = () => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  return (
    <styles.styledElements.FlexContainer
      p={isLargerThan576 ? styles.paddings.xlarge : styles.paddings.large}
      fldir={isLargerThan576 ? "row" : "column"}
      jc="space-between"
      style={footerContainerStyle}
      gap={isLargerThan576 ? "0px" : "20px"}
      
    >
      <styles.styledElements.FlexContainer fldir="column">
        <img src="/assets/images/logo/logo.png" style={{ ...footerLogoStyle, border: "1px solid lightgrey", borderRadius: "5px" }} />
        <p
          style={{ ...styles.textStyles.paragraphStyles, ...footerParaStyles }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Auctor libero
          id et, in gravida. Sit diam duis mauris nulla cursus. Erat et lectus
          vel ut sollicitudin elit at amet.
        </p>
      </styles.styledElements.FlexContainer>
      <styles.styledElements.FlexContainer>
        <FooterColumns />
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default Footer;

const FooterColumns = () => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  return (
    <styles.styledElements.FlexContainer>
      <styles.styledElements.FlexContainer fldir="column" style={{ gap: isLargerThan576 ? "0px" : "20px" }}>
        <h4
          style={{
            ...styles.textStyles.subHeadingStyles,
            ...footerHeadingStyle,
          }}
        >
          About Us
        </h4>
        <ul style={footerParaStyles}>
          <li>Press</li>
          <li>Careers</li>
        </ul>
      </styles.styledElements.FlexContainer>
      <styles.styledElements.FlexContainer fldir="column">
        <h4
          style={{
            ...styles.textStyles.subHeadingStyles,
            ...footerHeadingStyle,
          }}
        >
          Customer Care
        </h4>
        <ul style={footerParaStyles}>
          <li>FAQ</li>
          <li>Returns</li>
          <li>Shipping</li>
        </ul>
      </styles.styledElements.FlexContainer>
      <styles.styledElements.FlexContainer fldir="column">
        <h4
          style={{
            ...styles.textStyles.subHeadingStyles,
            ...footerHeadingStyle,
          }}
        >
          Contact Us
        </h4>
        <ul style={footerParaStyles}>
          <li>Facebook</li>
          <li>Twitter</li>
          <li>Instagram</li>
          <li>LinkedIn</li>
        </ul>
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};
