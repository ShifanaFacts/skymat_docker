"use client";
import React from "react";
import {
  Box,
  VStack,
  Heading,
  Text,
  Link,
  List,
  ListItem,
  useMediaQuery,
  Flex,
  HStack,
} from "@chakra-ui/react";
import { FaArrowRight } from "react-icons/fa6";
import { IoIosLink } from "react-icons/io";

const credentialsStyle = {
  background: "linear-gradient(90deg, rgba(56,161,219,1) 27%, rgba(86,61,145,1) 100%)",
};

const AboutUs = () => {
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");

  return (
    <Box p={{ base: 6, md: 12 }}>
      {/* Main Heading */}
      <Flex justify="center" mb={8}>
        <Heading as="h2" fontSize={{ base: "2xl", md: "3xl" }} color="blue.500">
          About Us
        </Heading>
      </Flex>

      {/* Content Sections */}
      <VStack spacing={12} align="start">
        {/* Section 1: Who We Are */}
        <Box>
          <Heading as="h3" fontSize={{ base: "lg", md: "xl" }} mb={4} color="blue.600">
            Who We Are
          </Heading>
          <Text fontSize={{ base: "sm", md: "md" }} color="gray.700">
            A COMPANY THAT PROVIDES INNOVATIVE BUILDING SOLUTIONS
          </Text>
        </Box>

        {/* Section 2: The History Behind */}
        <Box>
          <Heading as="h3" fontSize={{ base: "lg", md: "xl" }} mb={4} color="blue.600">
            The History Behind
          </Heading>
          <VStack spacing={4} align="start">
            <Text lineHeight="1.8" textAlign={{ base: "justify", md: "left" }} color="gray.700">
              Established in the year 2005 by a group of enterprising engineers
              and entrepreneurs, SKYMAT is a member company of TRITON MIDDLE EAST
              LLC, who are one of the leading silicone sealant manufacturers and
              convert all types of Sealants, Adhesive tapes, Architectural glass
              products, and Hardware accessories.
            </Text>
            <Text lineHeight="1.8" textAlign={{ base: "justify", md: "left" }} color="gray.700">
              We are located in Dubai, UAE and have business points all over the
              UAE such as Dubai (C.O), Sharjah (R.H.O), Abu Dhabi, Al Ain, Ajman,
              and UAQ to meet our customers' requirements on a day-to-day basis.
            </Text>
            <Text lineHeight="1.8" textAlign={{ base: "justify", md: "left" }} color="gray.700">
              SKYMAT is the sole agent and stockist marketing channel for Tritosil
              Sealants for the regions covering Africa, the Middle East, and
              Southeast Asia. SKYMAT is also into the conversion of Double-sided
              adhesive tapes, Masking Tapes, BOPP tapes, and other DIY tapes in
              the region. We use state-of-the-art technology machinery to
              emphasize quality consistently. We also conduct training programs
              and technical discussions with our labor force at frequent intervals
              with the ultimate goal of delivering a class product every time.
            </Text>
            <Text lineHeight="1.8" textAlign={{ base: "justify", md: "left" }} color="gray.700">
              In our mission to exceed expectations, we spare no resources with
              respect to workforce training and technology application. We truly
              believe that comprehensive training in cooperation with a resilient
              foundation is the most essential attribute needed to achieve
              continuous development and service improvements.
            </Text>
          </VStack>
        </Box>

        {/* Section 3: Other Areas */}
        <Box>
          <Heading as="h3" fontSize={{ base: "lg", md: "xl" }} mb={4} color="blue.600">
            Venturing into Other Areas
          </Heading>
          <Text lineHeight="1.8" textAlign={{ base: "justify", md: "left" }} color="gray.700">
            We are venturing into other areas of the construction industry with
            our principal, Triton Middle East LLC, UAE for all kinds of
            Sealants, Adhere Industrial Tapes Ltd - UK for Industrial, Glass,
            and Glazing Products in the Tapes segment, Ozone India for
            Architectural glass fittings, and Britta for Aluminum accessories.
          </Text>
        </Box>

        {/* Section 4: Our Market Presence */}
        <Box>
          <Heading as="h3" fontSize={{ base: "lg", md: "xl" }} mb={4} color="blue.600">
            Our Market Presence
          </Heading>
          <Text lineHeight="1.8" textAlign={{ base: "justify", md: "left" }} color="gray.700">
            SKYMAT is globally active, serving regions such as Bahrain, Qatar, Oman, Saudi Arabia,
            and others since 2005. We continue to expand across Africa and the Arab League.
          </Text>
        </Box>

        {/* Section 5: Certifications */}
        {/* <Box p={6} width={"100%"} bgGradient="linear(to-r, blue.400, purple.600)" borderRadius="md">
          <List spacing={4} color="white">
            {[
              "Compatibility Testing ASTM C1087 by Dow Corning, UK (2006)",
              "Compatibility Testing ASTM C1087 by Sika, UK (2006)",
              "Sealant testing in EU laboratories (available upon request)",
            ].map((item, idx) => (
              <ListItem key={idx} display="flex" alignItems="center">
                <FaArrowRight style={{ marginRight: "10px" }} />
                {item}
              </ListItem>
            ))}
          </List>
        </Box> */}
      </VStack>

      {/* <VStack marginTop={10}>
      <Box  p={isLargerThan768?6:2} width={"100%"} bgGradient="linear(to-r, blue.400, purple.600)" borderRadius="md">
          <List fontSize={!isLargerThan768&&12} spacing={4} color="white">

            <ListItem display="flex" alignItems="center">
              <FaArrowRight style={{ marginRight: "10px" }} />
              Compatibility Testing ASTM C1087 by Dow Corning, UK (2006)
            </ListItem>

          </List>
        </Box>
        <Box p={isLargerThan768?6:2} width={"100%"} bgGradient="linear(to-r, blue.400, purple.600)" borderRadius="md">
          <List fontSize={!isLargerThan768&&12} spacing={4} color="white">

            <ListItem display="flex" alignItems="center">
              <FaArrowRight style={{ marginRight: "10px" }} />
              Compatibility Testing ASTM C1087 by Sika, UK (2006)
            </ListItem>

          </List>
        </Box>
        <Box  p={isLargerThan768?6:2} width={"100%"} bgGradient="linear(to-r, blue.400, purple.600)" borderRadius="md">
          <List fontSize={!isLargerThan768&&12} spacing={4} color="white">

            <ListItem display="flex" alignItems="center">
              <FaArrowRight style={{ marginRight: "10px" }} />
              Sealant testing in EU laboratories (available upon request)
            </ListItem>

          </List>
        </Box>
      </VStack> */}

      {/* Footer Section: Useful Links */}

      <Box mt={8}>
        <HStack flexDirection={"column"} spacing={4} align="start">
          <Heading fontSize={{ base: "lg", md: "xl" }} color="blue.600">
            Useful Links
          </Heading>
          <List spacing={4}>
            <ListItem>
              <Link
                href="https://www.linkedin.com/posts/skymat-building-materials-trading-l-l-c_britta-brittauae-brittapremium-activity-7277209413067661313-ijYX?utm_source=social_share_sheet&utm_medium=member_desktop_web"
                isExternal
                color="blue.500"
                display="flex"
                alignItems="center"
              >
                <IoIosLink style={{ marginRight: "8px" }} />
                Britta
              </Link>
            </ListItem>
            {/* <ListItem>
              <Link
                href="https://www.youtube.com/watch?v=A7iQUlAOEXU"
                isExternal
                color="blue.500"
                display="flex"
                alignItems="center"
              >
                <IoIosLink style={{ marginRight: "8px" }} />
                Triton Middle East LLC.
              </Link>
            </ListItem> */}
          </List>
        </HStack>
      </Box>
    </Box>
  );
};

export default AboutUs;

