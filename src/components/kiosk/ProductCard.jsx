"use client";

import React, { useState,forwardRef  } from "react";
import { useRouter } from "next/navigation";
import styled from "styled-components";
import { Box, Text, useMediaQuery, Skeleton } from "@chakra-ui/react";
import { MdAddShoppingCart } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";
import { FaRegMoneyBillAlt } from "react-icons/fa";
import { BsInboxes } from "react-icons/bs";
import styles from "@/styles/styles";
import { useUserContext } from "@/contexts/UserContext";
import { enqueueSnackbar } from "notistack";
import Link from "next/link";
import axios from "axios";
import { useCartContext } from "@/contexts/CartContext";
// Styled components
const CardWrapper = styled(Box)`
  background: #08080854;
  flexBasis: 200px;
  display: flex;
  flex-direction: column;
  min-width: 330px;
  max-width: 330px;
  box-shadow: ${styles.shadows.primary};
  padding: 10px;
  border-radius: ${styles.radius.small};
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: scale(1.02);
    box-shadow: ${styles.shadows.primary};
  }

  @media (max-width: 576px) {
    flex-direction: column;
    align-items: start;
    min-width: 100%;
  }
`;

const StyledImage = styled.img`
  width: 100%;
  height: 250px;
  border-radius: ${styles.radius.small};
  object-fit: contain;

  @media (max-width: 576px) {
    width: 100%;
  }
`;

const DescriptionContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
  justify-content:space-between;

  @media (max-width: 576px) {
    padding-left: 0;
  }
`;

const DetailBox = styled(Box)`
  display: flex;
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
  font-size: 16px;
  display: flex;
  justify-content: center;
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


const ProductCard = forwardRef(({
  imageUrl,
  title,
  description,
  price,
  productCode,
  productRate,
}, ref) => {
  const router = useRouter();
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [submitData, setSubmitData] = useState({
    productCode: productCode,
    orderQuantity: 1,
    productRate: productRate,
    orderType: "PUT",
  });
  // context
  const { userId, isLoggedIn } = useUserContext();
  const { cartCount, updateCartCount } = useCartContext();

  //
  const [isLoading, setIsLoading] = useState(true);

  const handleImageLoad = () => {
    setIsLoading(false);
  };
  // Constants
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;
  //
  const handleAddToCartClick = () => {
    if (isLoggedIn) {
      () => enqueueSnackbar("already logged in !");
    } else {
      () => enqueueSnackbar("please login to continue!");
    }
  };

  const handleAddClick = async (e) => {
    if (isLoggedIn && userId) {
      try {
        const response = await axios.post(
          feAPI_opensection,
          {
            containerId: ["handleOrders"],
            ...submitData,
            customerID: userId,
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        if (response?.data?.[0]?.data?.orders) {
          const theData = response?.data?.[0]?.data?.orders;
          updateCartCount(theData?.length );
          enqueueSnackbar("Item added to cart ", {
            autoHideDuration: 3000,
            variant: "success",
            anchorOrigin: { vertical: "bottom", horizontal: "right" },
          });
        }
      } catch (err) {
        console.error("Error occured while placing order: ", err);
      }
    } else {
      enqueueSnackbar("Please login to place order", {
        autoHideDuration: 3000,
        variant: "error",
      });
    }
  };
  console.log(imageUrl,"imageUrl")
  return (
    <CardWrapper ref={ref}>
      <DescriptionContainer>
        <Link href="/kiosk/product-details">
          <Box
            display="flex"
            justifyContent="center "
            background="#fff"
            borderRadius="3px"
          >
            {isLoading && (
                <Box
                position="relative"
                className="animate-pulse"
              >
              <Skeleton height="250px" width="250px" border="1px solid">
                <Box
                  position="absolute"
                  top="50%"
                  left="50%"
                  transform="translate(-50%, -50%)"
                  color="gray.500"
                  fontSize="lg"
                >
                  <p>Loading...</p>
                </Box>
              </Skeleton>
              </Box>
            )}
            <Link  href={`/kiosk/product-details/${productCode}/${description}`}>
            <StyledImage
              src={imageUrl}
              alt={title} 
              style={{ display: isLoading ? "none" : "block" }}
              onLoad={handleImageLoad}
            />
            </Link>
          </Box>
          <Box height="60px" overflow="visible" position="relative" display="flex" justifyContent="center" alignItems="center">
          <Text
             fontSize={isLargerThan576 ? "md" : "sm"}
             fontWeight="bold"
             color="#fff"
             margin="20px 0px"
             height="100%" 
            display="flex" 
            alignItems="center" 
            justifyContent="center" 
            whiteSpace="normal" 
            lineHeight="1.2" 
          >
             {title}
             </Text>
          </Box>
          <Box display="flex" flexDirection="column" gap="10px">
            <DetailBox>
              <Text
                style={{ display: "flex", gap: "5px", alignItems: "center" }}
              >
                <FaRegMoneyBillAlt /> Price:
              </Text>
              <Text>AED {price}</Text>
            </DetailBox>
            <DetailBox>
              <Text
                style={{ display: "flex", gap: "5px", alignItems: "center" }}
              >
                <BsInboxes /> Stock:
              </Text>
              <Text>899</Text>
            </DetailBox>
          </Box>
        </Link>
        <Box display="flex" flexDirection={"column"} gap="10px" mt="5px">
          <DynamicButton bgc="#38a1db" hvc="#218bc5" onClick={handleAddClick}>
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
});
ProductCard.displayName = 'ProductCard'; 
export default ProductCard;
