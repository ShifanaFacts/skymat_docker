"use client";
import React from "react";
import styled from "styled-components";
import { MdShoppingCartCheckout } from "react-icons/md";
import { VscDebugContinueSmall } from "react-icons/vsc";
import { useMediaQuery, Text, Box, Button } from "@chakra-ui/react";
import styles from "@/styles/styles";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useRouter } from "next/navigation";
import { Divider } from "@chakra-ui/react";
import { FaCreditCard } from "react-icons/fa";
import { BsCash } from "react-icons/bs";
// Styled components
const FlexColumnWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;
// Styled components
const CardWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap:10px;
  box-shadow: rgba(149, 157, 165, 0.2) 0px 4px 12px;
  border-radius: 10px;
  background: #ffffff;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
 height:100%;


  @media (max-width: 576px) {
    flex-direction: row;
    align-items: stretch;
    width: 100%;
  }
`;

const SummarySection = styled(Box)`
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1rem;
  justify-content: center;
  align-items: center;
  cursor:pointer;
    &:hover {
    transform: scale(1.02);
    box-shadow: rgba(149, 157, 165, 0.3) 0px 8px 16px;
  }
`;

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const CheckoutPaymentTypes = ({ refreshPage ,setPaymentMethod,paymentMethod}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  const router = useRouter();

  // context
  const { cartCount, cartSubTotal, tax, grandTotal } = useCartContext();
  const { isLoggedIn, userId } = useUserContext();

  const { enqueueSnackbar } = useSnackbar();
  // functions
  const paymentTypes = [
    { Id: 0, Icon: <FaCreditCard />, PaymentType: "Debit/Credit Card" },
    { Id: 1, Icon: <BsCash />, PaymentType: "Cash On Delivery",color:"#6FA059" },
  ];
  return (
    <FlexColumnWrapper>
      <h2 style={styles.textStyles.subHeadingStyles}>Payment</h2>

      <CardWrapper>
        {paymentTypes?.length > 0 &&
          paymentTypes?.map((item, index) => (
            <>
              <SummarySection key={index} 
              style={{
                transform:paymentMethod==item.PaymentType?'scale(1.02)':"none",
                boxShadow:paymentMethod==item.PaymentType&& 'rgba(149, 157, 165, 0.3) 0px 8px 16px'
              }}
                
              >
                {item.Icon}
                <Box display="flex" justifyContent="space-between" py={1} 
                  onClick={()=>setPaymentMethod(item.PaymentType)}>
                  <Text fontSize="sm" fontWeight="500"
                  color={paymentMethod==item.PaymentType&&"#514295"}
                  >
                    {item.PaymentType}
                  </Text>
                </Box>
              </SummarySection>
              <Divider orientation="vertical" />
            </>
          ))}
      </CardWrapper>
    </FlexColumnWrapper>
  );
};

export default CheckoutPaymentTypes;
