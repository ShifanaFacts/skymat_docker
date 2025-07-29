"use client";
import React, { useEffect, useState } from "react";
import { Flex, Image, Text, Button, Input, Box } from "@chakra-ui/react";
import styled from "styled-components";
import styles from "@/styles/styles";
import { MdDelete } from "react-icons/md";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import { CiNoWaitingSign } from "react-icons/ci";
import { useRouter } from "next/navigation";
import Link from "next/link";
// styled
const CardWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  box-shadow: rgba(149, 157, 165, 0.2) 0px 4px 12px;
  padding: 8px;
  border-radius: 10px;
  background: #ffffff;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
  &:hover {
    transform: scale(1.02);
    box-shadow: rgba(149, 157, 165, 0.3) 0px 8px 16px;
  }

  @media (max-width: 576px) {
    align-items: stretch;
    width: 100%;
  }
`;

const DescriptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  padding: 0 8px;

  @media (max-width: 576px) {
    padding: 8px;
  }
`;

const PriceSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px;
  border-radius: 6px;
`;
const FlexRow = styled.div`
  display: flex;
  flex-direction: row;
  gap: 5px;
  align-items: center;
`;

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const CheckoutProductCart = ({
  productId,
  imageUrl,
  title,
  description,
  rate,
  orderQty,
  refreshPage,
  itemUnit,
  showRemoveButton = true,
}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [quantity, setQuantity] = useState(orderQty);
  const router = useRouter();
  // context
  const { enqueueSnackbar } = useSnackbar();
  const { updateCartCount } = useCartContext();
  const { userId } = useUserContext();

  return (
    <CardWrapper>
      <styles.styledElements.FlexContainer
        width={isLargerThan576 ? "fit-content" : "fit-content"}
      >
        <Link
          prefetch={true}
          href={`/online/product-details/${productId}/${description}`}
        >
          <Image
            src={imageUrl}
            alt={title}
            // boxSize={{ base: "100%", md: "150px" }}
            boxSize={isLargerThan576 ? "120px" : "80px"}
            objectFit="contain"
            borderRadius="md"
            mr={{ base: 0, md: 4 }}
            mb={{ base: 4, md: 0 }}
          />
        </Link>
      </styles.styledElements.FlexContainer>

      <DescriptionContainer>
        <Text
          fontWeight="bold"
          fontSize={isLargerThan576 ? "14px" : "16px"}
          mb="2"
        >
          {title}
        </Text>
        <Text fontSize="12px" color="gray.600">
          {description}
        </Text>
        <PriceSection>
          <FlexRow>
            <Text fontWeight="bold" fontSize="sm">
              Subtotal: AED {rate}
            </Text>
            <Text fontWeight="bold" fontSize="sm">
              {itemUnit}
            </Text>
            <Text fontSize="sm" color="gray.600">
              ({quantity} Item)
            </Text>
          </FlexRow>
        </PriceSection>
        <Text fontSize="10px" fontWeight="500" color="gray.600">
          <FlexRow>
            <CiNoWaitingSign />
            Non Returnable
          </FlexRow>
        </Text>
      </DescriptionContainer>
    </CardWrapper>
  );
};

export default CheckoutProductCart;
