"use client";
import React from "react";
import { Box, Flex, Image, Heading, Text, Button } from "@chakra-ui/react";
import styled from "styled-components";
import styles from "@/styles/styles";
import { MdAddShoppingCart } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";

const CardWrapper = styled.div`
  display: flex;
  flex-direction: row;
  box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;
  padding: 10px;
`;
const DescriptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap:20px;
  min-width: 500px;
`;
const ProductCard = ({ imageUrl, title, description, price }) => {
  return (
    <CardWrapper>
      <Image
        src={imageUrl}
        alt={title}
        boxSize={{ base: "100%", md: "200px" }}
        objectFit="cover"
        borderRadius="md"
        mr={{ base: 0, md: 4 }}
        mb={{ base: 4, md: 0 }}
      />
      <DescriptionContainer>
        <styles.styledElements.FlexContainer fldir="column" gap="10px">
          <h2>{title}</h2>
          <h4 mb={4}>{description}</h4>
          <h6 fontSize="xl" fontWeight="bold" mb={4}>
            ${price}
          </h6>
        </styles.styledElements.FlexContainer>

        <styles.styledElements.FlexContainer jc="flex-start" gap="20px">
          <styles.styledElements.StyledButton
            bg={styles.colors.pastelColors.info3}
            color={styles.colors.white[100]}
            fontSize={styles.textStyles.font.small}
            borderRadius="6px"
            padding={styles.paddings.small}
            hoverBg={styles.colors.special.info}
            width="120px"
          >
            Add to cart
            <MdAddShoppingCart style={styles.iconStyle.iconDefaultStyle} />
          </styles.styledElements.StyledButton>
          <styles.styledElements.StyledButton
            bg={styles.colors.pastelColors.primary3}
            color={styles.colors.white[100]}
            fontSize={styles.textStyles.font.small}
            borderRadius="6px"
            padding={styles.paddings.small}
            hoverBg={styles.colors.special.info}
            width="150px"
          >
            Specifications
            <IoDocumentTextOutline style={styles.iconStyle.iconDefaultStyle} />
          </styles.styledElements.StyledButton>
        </styles.styledElements.FlexContainer>
      </DescriptionContainer>
    </CardWrapper>
  );
};

export default ProductCard;
