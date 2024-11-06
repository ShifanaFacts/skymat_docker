"use client";
import React from "react";
import { Box, Text, VStack, Heading, Divider, useMediaQuery } from "@chakra-ui/react";

const PrivacyPolicy = () => {
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");

  return (
    <Box p={{ base: 6, md: 12 }} mx="auto" sx={{border:"1px solid lightgrey", margin:isLargerThan480?"20px":"10px"}}>
      <VStack spacing={10} align="start">
        
        {/* Header Section */}
        <Box>
          <Heading size="lg" color="teal.600" fontSize={isLargerThan480?"2xl":"lg"}>
            Privacy Policy
          </Heading>
          {/* <Text fontSize="md" color="gray.500" mt={2}>
            Last Updated: 04/11/2024
          </Text> */}
          <Text mt={6} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            Skymat Building Materials Trading LLC is committed to protecting
            your privacy. This Privacy Policy outlines how we collect, use,
            and safeguard your information when you visit our Site. Please read
            it carefully.
          </Text>
        </Box>

        <Divider />

        {/* Privacy Sections */}
        <Box>
          <Heading size="md" color="teal.600" fontSize={isLargerThan480?"xl":"sm"}>1. Information Collection</Heading>
          <Text mt={4} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            We may collect personal information that you voluntarily provide to
            us, including your name, email address, phone number, and payment
            details when you create an account or make a purchase on our Site.
          </Text>
        </Box>

        <Box>
          <Heading size="md" color="teal.600" fontSize={isLargerThan480?"xl":"sm"}>2. Use of Information</Heading>
          <Text mt={4} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            We use the information we collect to process transactions, improve
            our Site, communicate with you, and send promotional offers, if
            opted in. We do not sell or share your personal information with
            third parties except as required for services such as payment
            processing and delivery.
          </Text>
        </Box>

        <Box>
          <Heading size="md" color="teal.600" fontSize={isLargerThan480?"xl":"sm"}>3. Data Security</Heading>
          <Text mt={4} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            We take reasonable measures to protect your data from unauthorized
            access, alteration, or disclosure. However, no method of
            transmission over the internet is 100% secure.
          </Text>
        </Box>

        <Box>
          <Heading size="md" color="teal.600" fontSize={isLargerThan480?"xl":"sm"}>4. Cookies</Heading>
          <Text mt={4} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            Our Site uses cookies to enhance user experience, gather general
            visitor information, and track visits to our Site. You may choose to
            disable cookies in your browser settings.
          </Text>
        </Box>

        <Box>
          <Heading size="md" color="teal.600" fontSize={isLargerThan480?"xl":"sm"}>5. Third-Party Links</Heading>
          <Text mt={4} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            Our Site may contain links to third-party websites. We are not
            responsible for the privacy practices of these external sites. We
            encourage you to review their privacy policies before sharing any
            personal information.
          </Text>
        </Box>

        <Box>
          <Heading size="md" color="teal.600" fontSize={isLargerThan480?"xl":"sm"}>6. Changes to Privacy Policy</Heading>
          <Text mt={4} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            We may update this Privacy Policy from time to time. Any changes
            will be posted on this page with the updated effective date.
          </Text>
        </Box>

        {/* Contact Information */}
        <Box>
          <Heading size="md" color="teal.600" fontSize={isLargerThan480?"xl":"sm"}>Contact Information</Heading>
          <Text mt={4} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            Skymat Building Materials Trading LLC <br />
            P.O BOX: 3350 <br />
            Umm Al Quwain, UAE
          </Text>
        </Box>
      </VStack>
    </Box>
  );
};

export default PrivacyPolicy;
