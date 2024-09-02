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
cursor:pointer;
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

  showRemoveButton = true,
}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [quantity, setQuantity] = useState(orderQty);
  const router = useRouter();
  // context
  const { enqueueSnackbar } = useSnackbar();
  const { updateCartCount } = useCartContext();
  const { userId } = useUserContext();

  // functions
  const handleQuantityChange = (e) => {
    setQuantity(Number(e.target.value));
  };

  const handleRemoveItem = async (id) => {
    if (userId) {
      try {
        const response = await axios.post(
          feAPI_opensection,
          {
            containerId: ["handleOrders"],
            customerID: userId,
            productCode: id,
            orderQuantity: orderQty,
            productRate: rate,
            orderType: "cancel",
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response?.data[0]?.data?.orders) {
          const theData = response?.data[0]?.data?.orders;
          updateCartCount(theData?.length ?? 0);
          refreshPage();
          enqueueSnackbar("Item removed from cart ", {
            autoHideDuration: 3000,
            variant: "success",
            anchorOrigin: { vertical: "bottom", horizontal: "right" },
          });
        }
      } catch (err) {
        enqueueSnackbar("Something went wrong ", {
          autoHideDuration: 3000,
          variant: "error",
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
        });
      }
    } else {
      enqueueSnackbar("Please login again to remove item from cart ", {
        autoHideDuration: 3000,
        variant: "warning",
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
      });
    }
  };

  return (
    <CardWrapper
      onClick={() => router.push(`/online/product-details/${productId}/${description}`)}
    >
      <styles.styledElements.FlexContainer
        width={isLargerThan576 ? "fit-content" : "fit-content"}
      >
        <Image
          src={imageUrl}
          alt={title}
          // boxSize={{ base: "100%", md: "150px" }}
          boxSize={isLargerThan576 ? "120px" : "80px"}
          objectFit="cover"
          borderRadius="md"
          mr={{ base: 0, md: 4 }}
          mb={{ base: 4, md: 0 }}
        />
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
            <Text fontSize="sm" color="gray.600">
              ({quantity} Item)
            </Text>
          </FlexRow>
        </PriceSection>
        <Text fontSize="10px" fontWeight="500" color="gray.600">
          <FlexRow>
            <CiNoWaitingSign />
            Not Returnable
          </FlexRow>
        </Text>
      </DescriptionContainer>
    </CardWrapper>
  );
};

export default CheckoutProductCart;
