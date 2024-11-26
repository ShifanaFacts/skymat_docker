"use client";
import React from "react";
import { Box, List, Link, VStack, HStack, Heading, ListItem } from "@chakra-ui/react";
import styles from "@/styles/styles";
import { FaArrowRight } from "react-icons/fa6";
import styled from "styled-components";
import { useMediaQuery } from "@chakra-ui/react";
import { IoIosLink } from "react-icons/io";

const credentialsStyle = {
  background: "rgb(56,161,219)",
  background:
    "linear-gradient(90deg, rgba(56,161,219,1) 27%, rgba(86,61,145,0.9641106442577031) 100%)",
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

const StyledBox = styled.div``;

const AboutUs = () => {
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");
  return (
    <Box p={isLargerThan768 ? 12 : 6}>
      <styles.styledElements.FlexContainer jc="center">
        <h2 style={styles.textStyles.headingStyles}>About Us</h2>
      </styles.styledElements.FlexContainer>
      <VStack spacing={12} align="start">
        <StyledBox>
          <h2 style={styles.textStyles.headingStyles}>Who We Are</h2>
          <p style={{ ...styles.textStyles.paragraphStyles }}>
            A COMPANY THAT PROVIDES INNOVATIVE BUILDING SOLUTIONS
          </p>
        </StyledBox>

        <Box>
          <h2 style={styles.textStyles.headingStyles}>The History Behind</h2>
          <p
            style={{
              ...styles.textStyles.paragraphStyles,
              lineHeight: "30px",
              textAlign: !isLargerThan768 && "justify",
            }}
          >
            Established in the year 2005 by a group of enterprising engineers
            and entrepreneurs, SKYMAT is a member company of TRITON MIDDLE EAST
            LLC, who are one of the leading silicone sealant manufacturers and
            convert all types of Sealants, Adhesive tapes, Architectural glass
            products, and Hardware accessories.
          </p>
          <p
            style={{
              ...styles.textStyles.paragraphStyles,
              lineHeight: "30px",
              textAlign: !isLargerThan768 && "justify",
            }}
          >
            We are located in Dubai, UAE and have business points all over the
            UAE such as Dubai (C.O), Sharjah (R.H.O), Abu Dhabi, Al Ain, Ajman,
            and UAQ to meet our customers' requirements on a day-to-day basis.
          </p>
          <p
            style={{
              ...styles.textStyles.paragraphStyles,
              lineHeight: "30px",
              textAlign: !isLargerThan768 && "justify",
            }}
          >
            SKYMAT is the sole agent and stockist marketing channel for Tritosil
            Sealants for the regions covering Africa, the Middle East, and
            Southeast Asia. SKYMAT is also into the conversion of Double-sided
            adhesive tapes, Masking Tapes, BOPP tapes, and other DIY tapes in
            the region. We use state-of-the-art technology machinery to
            emphasize quality consistently. We also conduct training programs
            and technical discussions with our labor force at frequent intervals
            with the ultimate goal of delivering a class product every time.
          </p>
          <p
            style={{
              ...styles.textStyles.paragraphStyles,
              lineHeight: "30px",
              textAlign: !isLargerThan768 && "justify",
            }}
          >
            In our mission to exceed expectations, we spare no resources with
            respect to workforce training and technology application. We truly
            believe that comprehensive training in cooperation with a resilient
            foundation is the most essential attribute needed to achieve
            continuous development and service improvements.
          </p>
        </Box>

        <Box>
          <h2 style={styles.textStyles.headingStyles}>
            Venturing into Other Areas
          </h2>
          <p
            style={{
              ...styles.textStyles.paragraphStyles,
              lineHeight: "30px",
              textAlign: !isLargerThan768 && "justify",
            }}
          >
            We are venturing into other areas of the construction industry with
            our principal, Triton Middle East LLC, UAE for all kinds of
            Sealants, Adhere Industrial Tapes Ltd - UK for Industrial, Glass,
            and Glazing Products in the Tapes segment, Ozone India for
            Architectural glass fittings, and Britta for Aluminum accessories.
          </p>
        </Box>

        <Box>
          <h2 style={styles.textStyles.headingStyles}>Our Market Presence</h2>
          <p
            style={{
              ...styles.textStyles.paragraphStyles,
              lineHeight: "30px",
              textAlign: !isLargerThan768 && "justify",
            }}
          >
            Our markets are defined as Domestic and International. We are
            actively present in the global market since 2005 and are
            predominantly active in Bahrain, Qatar, Oman, Saudi Arabia, Kuwait,
            Jordan, Kenya, & India. Our exploration is still in progress with
            other African Nations and Arab League countries as well.
          </p>
        </Box>

        <styles.styledElements.FlexContainer
          fldir="column"
          shadow={styles.shadows.primary}
          p="30px 20px"
          br={styles.radius.small}
          style={credentialsStyle}
        >
          <List spacing={5}>
            <p
              style={{
                ...styles.textStyles.paragraphStyles,
                display: "flex",
                alignItems: "center",
                color: "#fff",
                fontSize: "16px",
                textAlign: !isLargerThan768 && "justify",
              }}
            >
              <FaArrowRight
                style={{
                  marginRight: "10px",
                  fontSize: !isLargerThan768 && "26px",
                }}
              />
              Compatibility Testing ASTM C1087 / ETAG 002 para 5.1.4.2.5 – for
              our Structural Glazing Tape 635ST since Feb, 2006 done by Dow
              Corning, UK.
            </p>
            <p
              style={{
                ...styles.textStyles.paragraphStyles,
                display: "flex",
                alignItems: "center",
                color: "#fff",
                fontSize: "16px",
                textAlign: !isLargerThan768 && "justify",
              }}
            >
              <FaArrowRight
                style={{
                  marginRight: "10px",
                  fontSize: !isLargerThan768 && "26px",
                }}
              />
              Compatibility Testing ASTM C1087 / EOTA ETAG 002 – for our
              Structural Glazing Tape 635ST since Sep, 2006 done by Sika, UK.
            </p>
            <p
              style={{
                ...styles.textStyles.paragraphStyles,
                display: "flex",
                alignItems: "center",
                color: "#fff",
                fontSize: "16px",
                textAlign: !isLargerThan768 && "justify",
              }}
            >
              <FaArrowRight
                style={{
                  marginRight: "10px",
                  fontSize: !isLargerThan768 && "26px",
                }}
              />
              Our sealants are tested in a third-party laboratory as requested
              by Project Consultants and Contractors. Specialized products are
              evaluated in the EU. (A copy can be arranged on Request)
            </p>
          </List>
        </styles.styledElements.FlexContainer>
      </VStack>
      <Box style={{ marginTop: "20px", display: "flex", gap: "15px", flexDirection: isLargerThan768 ? "row" : "column" }}>
        <Heading
          style={footerHeadingStyle}
          fontSize={isLargerThan1024 ? "20px" : "16px"}
        >
          USEFUL LINKS
        </Heading>
        <List style={{ ...footerParaStyles, display: "flex", gap: "15px", flexDirection: isLargerThan768 ? "row" : "column" }} fontSize={isLargerThan1024 ? "14px" : "12px"}>
          <ListItem>
            <Link
              prefetch={true}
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
    </Box>
  );
};

export default AboutUs;
