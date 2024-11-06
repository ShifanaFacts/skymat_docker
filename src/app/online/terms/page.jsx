"use client";
import React from "react";
import { Box, Text, VStack, Heading, List, Divider } from "@chakra-ui/react";
import { useMediaQuery } from "@chakra-ui/react";


const TermsAndConditions = () => {

  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");

  return (
    <Box p={{ base: 6, md: 12 }} mx="auto" sx={{border:"1px solid lightgrey", margin:isLargerThan480?"20px":"10px"}}>
      <VStack spacing={10} align="start">
        
        {/* Header Section */}
        <Box>
          <Heading size="lg" color="teal.600" fontSize={isLargerThan480?"2xl":"lg"}>
            Terms and Conditions
          </Heading>
          {/* <Text fontSize={isLargerThan480?"md":""} color="gray.500" mt={2}>
            Last Updated: 04/11/2024
          </Text> */}
          <Text mt={6} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            Welcome to Skymat Building Materials Trading LLC. These Terms and
            Conditions govern your use of our e-commerce website and the purchase
            of building materials from us. By using our Site, you agree to these
            Terms. Please read them carefully.
          </Text>
        </Box>

        <Divider />

        {/* Terms Sections */}
        <Box>
          <Heading size="md" color="teal.600" fontSize={isLargerThan480?"xl":"sm"}>1. Acceptance of Terms</Heading>
          <Text mt={4} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            By accessing or using our Site, you agree to be bound by these Terms and Conditions.
          </Text>
        </Box>

        <Box>
          <Heading size="md" color="teal.600" fontSize={isLargerThan480?"xl":"sm"}>2. Account Registration</Heading>
          <Text mt={4} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            To purchase products, you may need to create an account. You agree
            to provide accurate, current, and complete information during
            registration and maintain the security of your account information.
          </Text>
        </Box>

        <Box>
          <Heading size="md" color="teal.600" fontSize={isLargerThan480?"xl":"sm"}>3. Payment Terms</Heading>
          <Text mt={4} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            All payments made through credit or debit cards on our Site are
            processed in compliance with our bank’s terms and conditions. By
            providing your payment information, you authorize us to charge your
            payment method for the total order amount.
          </Text>
        </Box>

        {/* Additional sections follow the same format */}
        
        <Box>
          <Heading size="md" color="teal.600" fontSize={isLargerThan480?"xl":"sm"}>6. Returns and Refunds</Heading>
          <Text mt={4} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            Returns: Products purchased from our Site can be returned within one
            week of delivery if there is a genuine reason. The product must be unused
            and in its original packaging.
          </Text>
          <Text mt={2} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            Non-Cancellation of Confirmed Orders: Once an order is confirmed and ready
            for delivery, it cannot be canceled. However, the product may still be
            eligible for return in line with our return policy.
          </Text>
        </Box>

        {/* Intellectual Property Section */}
        <Box>
          <Heading size="md" color="teal.600" fontSize={isLargerThan480?"xl":"sm"}>7. Intellectual Property</Heading>
          <Text mt={4} fontSize={isLargerThan480?"lg":"sm"} color="gray.700" lineHeight="1.8">
            All content on our Site, including text, graphics, logos, and images, is
            the property of Skymat Building Materials Trading LLC or our licensors.
            Unauthorized use or distribution is prohibited.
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

export default TermsAndConditions;
