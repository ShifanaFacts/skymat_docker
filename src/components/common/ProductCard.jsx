"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import styled from "styled-components";
import { Box, Text, useMediaQuery } from "@chakra-ui/react";
import { MdAddShoppingCart } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";
import { FaRegMoneyBillAlt } from "react-icons/fa";
import { BsInboxes } from "react-icons/bs";
import styles from "@/styles/styles";
import { useUserContext } from "@/contexts/UserContext";
import { enqueueSnackbar } from "notistack";
import Link from "next/link";

// Styled components
const CardWrapper = styled(Box)`
  display: flex;
  flex-direction: column;
  min-width: 280px; /* Reduced minimum width for compact design */
  max-width: 280px; /* Fixed width for uniformity */
  box-shadow: ${styles.shadows.primary};
  padding: 16px; /* Consistent padding */
  border-radius: ${styles.radius.medium};
  background-color: #ffffff; /* White background for better contrast */
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: scale(1.03);
    box-shadow: ${styles.shadows.primary}; /* Consistent hover effect */
  }

  @media (max-width: 576px) {
    min-width: 100%; /* Responsive adjustment */
  }
`;

const StyledImage = styled.img`
  width: 100%; /* Full width for better responsiveness */
  height: 200px; /* Fixed height for consistency */
  border-radius: ${styles.radius.medium};
  object-fit: contain;
  margin-bottom: 10px; /* Margin for spacing */
`;

const DescriptionContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 8px; /* Reduced gap for compactness */
`;

const DetailBox = styled(Box)`
  display: flex;
  justify-content: space-between;
  background: #f9f9f9; /* Light gray background for details */
  padding: 8px; /* Consistent padding */
  border-radius: ${styles.radius.small};
  box-shadow: ${styles.shadows.light}; /* Light shadow for detail boxes */
  font-size: 14px; /* Consistent font size */
  font-weight: 500; /* Slightly lighter font weight */
`;

const DynamicButton = styled.button`
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px; /* Slightly larger font size */
  gap: 8px; /* Consistent gap */
  border-radius: 5px;
  outline: none;
  border: none;
  padding: 10px 15px; /* Slightly adjusted padding */
  transition: background-color 0.3s ease-in-out;
  background: ${(props) => props.bgc};

  &:hover {
    background: ${(props) => props.hvc};
  }
`;

const ProductCard = ({ imageUrl, title, description, price }) => {
  const router = useRouter();
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");

  // context
  const { userId, isLoggedIn } = useUserContext();

  const handleAddToCartClick = () => {
    if (isLoggedIn) {
      enqueueSnackbar("Item added to cart!", { variant: "success" });
    } else {
      enqueueSnackbar("Please log in to continue!", { variant: "warning" });
    }
  };

  return (
    <CardWrapper>
      <Link prefetch={true} href="/online/product-details">
        <StyledImage src={imageUrl} alt={title} />

        <DescriptionContainer>
          <Text fontSize={isLargerThan576 ? "lg" : "md"} fontWeight="bold">
            {title}
          </Text>
          <Text fontSize="sm" color="gray.600" noOfLines={3}>
            {description}
          </Text>
          <DetailBox>
            <Text display="flex" alignItems="center" gap="4px">
              <FaRegMoneyBillAlt /> Price:
            </Text>
            <Text>${price}</Text>
          </DetailBox>
          <DetailBox>
            <Text display="flex" alignItems="center" gap="4px">
              <BsInboxes /> Stock:
            </Text>
            <Text>899</Text>
          </DetailBox>
        </DescriptionContainer>
      </Link>
      <Box
        display="flex"
        flexDirection={"column"}
        gap="10px"
        mt="10px"
      >
        <DynamicButton
          bgc="#38a1db"
          hvc="#218bc5"
          onClick={handleAddToCartClick}
        >
          Add to cart
          <MdAddShoppingCart size="18px" />
        </DynamicButton>
        <DynamicButton bgc="#5b4595" hvc="#5538a1">
          Specifications
          <IoDocumentTextOutline size="18px" />
        </DynamicButton>
      </Box>
    </CardWrapper>
  );
};

export default ProductCard;
