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

const AboutUs = () => {
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");

  return (
    <Box p={{ base: 6, md: 12 }}>
      <Flex justify="center" mb={8}>
        <Heading as="h2" fontSize={{ base: "2xl", md: "3xl" }} color="blue.500">
          About Us
        </Heading>
      </Flex>

      <VStack spacing={12} align="start">
        <Box>
          <Heading as="h3" fontSize={{ base: "lg", md: "xl" }} mb={4} color="blue.600">
            Our Identity
          </Heading>
          <Text fontSize={{ base: "sm", md: "md" }} color="gray.700">
            At Skymat, we are more than just a company; we are a trusted partner in the
            construction and building materials industry. With a commitment to innovation,
            quality, and reliability, we provide cutting-edge solutions that enhance efficiency
            and durability.
          </Text>
        </Box>

        <Box>
          <Heading as="h3" fontSize={{ base: "lg", md: "xl" }} mb={4} color="blue.600">
            Our Story
          </Heading>
          <Text color="gray.700">
            Founded in 2005, Skymat is a member of Triton Middle East LLC, a leading manufacturer
            of silicone sealants and various building materials. Over the years, we have grown
            into a trusted industry name with a strong presence across the UAE and global markets.
          </Text>
        </Box>

        <Box>
          <Heading as="h3" fontSize={{ base: "lg", md: "xl" }} mb={4} color="blue.600">
            Our Expertise
          </Heading>
          <Text color="gray.700">
            Skymat is the sole agent and stockist marketing channel for Tritosil Sealants across
            Africa, the Middle East, and Southeast Asia. We specialize in converting High-Density
            Structural Glazing Tapes, Polyester tapes, double-sided adhesive tapes, masking tapes,
            and BOPP tapes using state-of-the-art technology to ensure precision and excellence.
          </Text>
        </Box>

        <Box>
          <Heading as="h3" fontSize={{ base: "lg", md: "xl" }} mb={4} color="blue.600">
            Expanding Our Horizons
          </Heading>
          <Text color="gray.700">
            We have ventured into other segments of the construction industry through strategic
            partnerships with leading global brands. By aligning with world-renowned manufacturers,
            we ensure that our customers receive only the best materials and solutions.
          </Text>
        </Box>

        <Box>
          <Heading as="h3" fontSize={{ base: "lg", md: "xl" }} mb={4} color="blue.600">
            Commitment to Quality & Innovation
          </Heading>
          <Text color="gray.700">
            We continuously invest in advanced manufacturing processes and adhere to stringent
            quality control measures, ensuring durability and reliability in every product.
          </Text>
        </Box>

        <Box>
          <Heading as="h3" fontSize={{ base: "lg", md: "xl" }} mb={4} color="blue.600">
            Serving a Global Market
          </Heading>
          <Text color="gray.700">
            Since our inception, Skymat has extended its footprint beyond the UAE, serving key
            markets such as Bahrain, Qatar, Oman, Saudi Arabia, and regions across Africa and
            the Arab League.
          </Text>
        </Box>

        <Box>
          <Heading fontSize={{ base: "lg", md: "xl" }} mb={4} color="blue.600">
            Why Choose Skymat?
          </Heading>
          <List spacing={3} color="gray.700">
            {["Over 19 years of excellence in the industry", "Commitment to innovation and quality",
              "Trusted across the Middle East, Africa, and Southeast Asia",
              "Stringent quality control measures", "Customer-centric approach"].map((item, idx) => (
              <ListItem key={idx} display="flex" alignItems="center">
                <FaArrowRight style={{ marginRight: "10px" }} />
                {item}
              </ListItem>
            ))}
          </List>
        </Box>
      </VStack>

      <Box mt={8}>
        <HStack flexDirection="column" spacing={4} align="start">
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
          </List>
        </HStack>
      </Box>
    </Box>
  );
};

export default AboutUs;
