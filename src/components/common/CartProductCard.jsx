"use client";
import React, { useState } from "react";
import { Flex, Image, Text, Button, Input, Box } from "@chakra-ui/react";
import styled from "styled-components";
import { MdDelete } from "react-icons/md";
import { useMediaQuery } from "@chakra-ui/react";

const CardWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  box-shadow: rgba(149, 157, 165, 0.2) 0px 4px 12px;
  padding: 8px;
  border-radius: 10px;
  background: #ffffff;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: scale(1.02);
    box-shadow: rgba(149, 157, 165, 0.3) 0px 8px 16px;
  }

  @media (max-width: 576px) {
    flex-direction: column;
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
  background: #f8f8f8;
  box-shadow: rgba(149, 157, 165, 0.1) 0px 4px 8px;
`;

const CartProductCard = ({ imageUrl, title, description, price }) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (e) => {
    setQuantity(Number(e.target.value));
  };

  return (
    <CardWrapper>
      <Image
        src={imageUrl}
        alt={title}
        boxSize={{ base: "100%", md: "150px" }}
        objectFit="cover"
        borderRadius="md"
        mr={{ base: 0, md: 4 }}
        mb={{ base: 4, md: 0 }}
      />
      <DescriptionContainer>
        <Text
          fontWeight="bold"
          fontSize={isLargerThan576 ? "18px" : "16px"}
          mb="2"
        >
          {title}
        </Text>
        <Text fontSize="sm" color="gray.600">
          {description}
        </Text>
        <PriceSection>
          <Input
            type="number"
            min="1"
            value={quantity}
            onChange={handleQuantityChange}
            size="sm"
            width="60px"
            textAlign="center"
            borderRadius="md"
            borderColor="gray.300"
            mr="4"
          />
          <Text fontWeight="bold" fontSize="sm">Subtotal: AED {price * quantity}</Text>
          <Button
            colorScheme="red"
            size="sm"
            leftIcon={<MdDelete />}
            mt={{ base: "2", md: "0" }}
          >
            Remove Item
          </Button>
        </PriceSection>
      </DescriptionContainer>
    </CardWrapper>
  );
};

export default CartProductCard;
