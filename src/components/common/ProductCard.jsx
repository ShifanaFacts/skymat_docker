"use client";

import React from "react";
import { useRouter } from "next/navigation";
import styled from "styled-components";
import { Box, Text, useMediaQuery } from "@chakra-ui/react";
import { MdAddShoppingCart } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";
import { FaRegMoneyBillAlt } from "react-icons/fa";
import { BsInboxes } from "react-icons/bs";
import styles from "@/styles/styles";
import { useUserContext } from "@/contexts/UserContext";
import { enqueueSnackbar } from "notistack";

// Styled components
const CardWrapper = styled(Box)`
  display: flex;
  flex-direction: column;
  min-width: 330px;
  max-width: 330px;
  box-shadow: ${styles.shadows.primary}; // Using styles
  padding: ${styles.paddings.medium}; // Using styles
  border-radius: ${styles.radius.medium}; // Using styles
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: scale(1.02);
    box-shadow: ${styles.shadows.primary}; // Using styles
  }

  @media (max-width: 576px) {
    flex-direction: column;
    align-items: start;
    min-width: 100%;
  }
`;

const StyledImage = styled.img`
  width: 250px;
  height: auto;
  border-radius: ${styles.radius.medium}; // Using styles
  object-fit: cover;

  @media (max-width: 576px) {
    width: 100%;
    height: 200px;
  }
`;

const DescriptionContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  ${"" /* flex: 1; */}

  @media (max-width: 576px) {
    padding-left: 0;
  }
`;

const DetailBox = styled(Box)`
  display: flex;
  width: 100%;
  flex-direction: row;
  justify-content: space-between;
  background: #fff;
  padding: ${styles.paddings.medium}; // Using styles
  border-radius: ${styles.radius.medium}; // Using styles
  box-shadow: ${styles.shadows.primary}; // Using styles
  font-size: 14px;
  font-weight: 600;
`;

const DynamicButton = styled.button`
  color: #fff;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  display: flex;
  gap: 10px;
  border-radius: 5px;
  outline: none;
  border: none;
  padding: 10px 20px;
  transition: background-color 0.5s ease-in-out;
  background: ${(props) => props.bgc};

  &:hover {
    background: ${(props) => props.hvc};
  }
`;

const ProductCard = ({ imageUrl, title, description, price }) => {
  const router = useRouter();
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  // context
  const { userId, isLoggedIn } = useUserContext();

  // styles

  // functions

  const handleClick = () => {
    router.push(`/online/product-details`);
  };

  const handleAddToCartClick = () => {
    if (isLoggedIn) {
      () => enqueueSnackbar("already logged in !");
    } else {
      () => enqueueSnackbar("please login to continue!");
    }
  };

  return (
    <CardWrapper>
      <Box
        display="flex"
        justifyContent="center"
        width={!isLargerThan576 && "100%"}
        onClick={handleClick}
      >
        <StyledImage src={imageUrl} alt={title} />
      </Box>
      <DescriptionContainer>
        <Text fontSize={isLargerThan576 ? "lg" : "md"} fontWeight="bold" mt={5}>
          {title}
        </Text>
        {/* <Text
          fontSize="sm"
          color="gray.600"
          style={{
            maxHeight: "6em",
            textOverflow: "ellipsis",
            overflow: "hidden",
            // whiteSpace: "nowrap",
        
            // textAlign:"justify"
          }}
        >
          "Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to Lorem Ipsum is simply dummy text of the printing and
          typesetting industry. Lorem Ipsum has been the industry's standard
          dummy text ever since the 1500s, when an unknown printer took a galley
          of type and scrambled it to Lorem Ipsum is simply dummy text of the
          printing and typesetting industry. Lorem Ipsum has been the industry's
          standard dummy text ever since the 1500s, when an unknown printer took
          a galley of type and scrambled it to "
        </Text> */}
        <Box
          display="flex"
          flexDirection="column"
          gap="10px"
          width={!isLargerThan576 && "100%"}
        >
          <DetailBox>
            <Text style={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <FaRegMoneyBillAlt /> Price:
            </Text>
            <Text>${price}</Text>
          </DetailBox>
          <DetailBox>
            <Text style={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <BsInboxes /> Stock:
            </Text>
            <Text>899</Text>
          </DetailBox>
        </Box>
        <Box
          display="flex"
          flexDirection={isLargerThan576 ? "row" : "column"}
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
      </DescriptionContainer>
    </CardWrapper>
  );
};

export default ProductCard;
