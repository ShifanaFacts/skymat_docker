"use client";

import React,{useRef} from "react";
import styles from "@/styles/styles";
import { Button, Image, Text,Divider } from "@chakra-ui/react";
import styled from "styled-components";
import CartItemsCheckout from "@/sections/CartItemsCheckout";
import { useMediaQuery } from "@chakra-ui/react";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { RiArrowRightWideLine } from "react-icons/ri";
// styles
const ButtonContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 10px;
`;
const ListContainer = styled.div``;
const OrderButton = styled(Button)`
  padding: 1.5rem 4rem;
  background: ${(props) => (props.type ? "#ffffff" : "#5063ac")};
  border: 2px solid #5063ac;
  color: ${(props) => (props.type ? "#5063ac" : "#ffffff")};
  text-transform: uppercase;
  &:hover {
    background: ${(props) => (props.type ? "#ffffff" : "#5063ac")};
    color: ${(props) => (props.type ? "#5063ac" : "#ffffff")};
    transform: scale(1.05);
    transition: transform 0.3s ease-in-out;
  }
`;
const CardWrapper = styled.div`
  display: flex;
  flex: 1;
  width:100%;
  flex-direction: column;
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
const FlexRow = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;
const AddressSection = styled.div`
  flex: 10;
  display: flex;
  flex-direction: column;
  gap:5px;
`;

const IconWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const DescriptionContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: row;
  justify-content: space-between;
  gap: 8px;
  flex: 1;
  padding: 0 8px;

  @media (max-width: 576px) {
    padding: 8px;
  }
`;

//
function OrderPlaced({ theOrderedProductList, theOrderedAddressList }) {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const btnRef = useRef(null);
  //
  console.log(theOrderedAddressList,"theOrderedAddressList")
  return (
    <styles.styledElements.FlexContainer
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "2rem 15rem",
        justifyContent: "center",
        gap: "10px",
      }}
    >
      <Image src="/assets/icons/sucess.png" alt="success" height={12} />
      <Text fontSize="1.5rem" fontWeight={500}>
        Order Placed
      </Text>
      <ButtonContainer>
        <OrderButton type="order">View Order Details</OrderButton>
        <OrderButton>Continue Shopping</OrderButton>
      </ButtonContainer>
      {/* --------product list----------- */}
      <CartItemsCheckout refreshPage="" productsList={theOrderedProductList} />
      {/* ----------address list-------- */}
      <CardWrapper>
        <FlexRow>
          <Text fontSize="sm" color="gray.600" fontWeight="600">
            {theOrderedAddressList?.ACCONDET_DOCTYPE?.includes("@")
              ? "PickUp Point"
              : "Delivery Address"}
          </Text>
        </FlexRow>
        <Divider orientation="horizontal" />
        <DescriptionContainer>
          <IconWrapper>
            {theOrderedAddressList?.ACCONDET_DOCTYPE?.includes("@") ? (
              <FaShop />
            ) : (
              <HiOutlineLocationMarker fontSize="1.5em" />
            )}
          </IconWrapper>
          <AddressSection>
            <Text fontSize="sm" fontWeight="400" color="gray.600">
              Deliver to
            </Text>
            <Divider orientation="horizontal" />
            <Text fontSize="sm" fontWeight="600" color="black.600">
              {theOrderedAddressList?.ACCONDET_NAME}
            </Text>
            <Text fontSize="sm" color="gray.600">
              {[
                theOrderedAddressList?.ACCONDET_ADDRESS?.includes("/")
                  ? theOrderedAddressList.ACCONDET_ADDRESS.split("/")[0]
                  : theOrderedAddressList?.ACCONDET_ADDRESS,
                theOrderedAddressList?.ACCONDET_COUNTRY,
                theOrderedAddressList?.ACCONDET_STATE,
                theOrderedAddressList?.ACCONDET_STREET,
              ]
                .filter(Boolean)
                .join(", ")}
            </Text>
            <Text
              fontWeight="600"
              fontSize={isLargerThan576 ? "14px" : "16px"}
              mb="2"
            >
              {theOrderedAddressList?.ACCONDET_MOBILE ?? ""}
            </Text>
          </AddressSection>
          <IconWrapper>
            <RiArrowRightWideLine
              cursor="pointer"
              onClick={() => {
                onOpen();
                setModalView("list");
              }}
              ref={btnRef}
            />
          </IconWrapper>
        </DescriptionContainer>
      </CardWrapper>
    </styles.styledElements.FlexContainer>
  );
}

export default OrderPlaced;
