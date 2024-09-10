"use client";
import React ,{useState}from "react";
import styled from "styled-components";
import { MdShoppingCartCheckout } from "react-icons/md";
import { VscDebugContinueSmall } from "react-icons/vsc";
import { useMediaQuery, Text, Box, Button } from "@chakra-ui/react";
import styles from "@/styles/styles";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import OrderPlacedPopup from "@/components/kiosk/OrderPlacedPopup";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useRouter } from "next/navigation";
import Link from "next/link";
// Styled components
const OverviewContainer = styled(Box)`
  width: 100%;
  height: fit-content;
  max-width: 400px;
  padding: ${() => styles.paddings.medium};
  border-radius: ${() => styles.radius.small};
  box-shadow: ${() => styles.shadows.primary};
  position: sticky;
  top: 100px;
  background: ${() => styles.colors.white[100]};
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  @media (max-width: 576px) {
    width: 100%;
  }

  &:hover {
    box-shadow: ${() => styles.shadows.primary};
  }
`;

const SummarySection = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 10px;
`;

const ButtonContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const StyledButton = styled.button`
  width: 100%;
  display: flex;
  gap: 10px;
  justify-content: center;
  align-items: center;
  color: #fff;
  font-size: 14px;
  border-radius: 5px;
  outline: none;
  border: none;
  padding: 10px 20px;
  transition: background-color 0.5s ease-in-out;
  background: rgb(8, 113, 184);
  background: linear-gradient(
    90deg,
    rgba(8, 113, 184, 0.9052871148459384) 40%,
    rgba(86, 61, 145, 0.9248949579831933) 61%
  );

  &:hover {
    background: rgb(86, 61, 145);
    background: linear-gradient(
      90deg,
      rgba(86, 61, 145, 1) 21%,
      rgba(8, 113, 184, 0.9052871148459384) 73%
    );
  }
`;
const StyledButton1 = styled.button`
  width: 100%;
  display: flex;
  gap: 10px;
  justify-content: center;
  align-items: center;
  color: #fff;
  font-size: 14px;
  border-radius: 5px;
  outline: none;
  border: none;
  padding: 10px 20px;
  transition: background-color 0.5s ease-in-out;
  background: rgb(34, 193, 195);
  background: linear-gradient(
    90deg,
    rgba(34, 193, 195, 1) 0%,
    rgba(253, 187, 45, 1) 100%
  );
  &:hover {
    background: rgb(34, 193, 195);
    background: linear-gradient(
      270deg,
      rgba(34, 193, 195, 1) 0%,
      rgba(253, 187, 45, 1) 100%
    );
  }
`;

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const KioskCartOverView = ({ refreshPage }) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  const router = useRouter();

  // context
  const { cartCount, cartSubTotal, tax, grandTotal } = useCartContext();
  const { isLoggedIn, userId } = useUserContext();

  const { enqueueSnackbar } = useSnackbar();
  // hooks
  const [checkout, setChekckOut] = useState(false);
  return (
    <OverviewContainer>
      <SummarySection>
        <Text fontSize="lg" fontWeight="bold" mb={2}>
          CART TOTALS
        </Text>
        <Box display="flex" justifyContent="space-between" py={1}>
          <Text fontSize="sm">Items:</Text>
          <Text fontSize="sm">{cartCount} Nos.</Text>
        </Box>
        <Box display="flex" justifyContent="space-between" py={1}>
          <Text fontSize="sm">Subtotal:</Text>
          <Text fontSize="sm">AED {cartSubTotal}</Text>
        </Box>
        <Box display="flex" justifyContent="space-between" py={1}>
          <Text fontSize="sm">Tax:</Text>
          <Text fontSize="sm">AED {tax}</Text>
        </Box>
        <Box display="flex" justifyContent="space-between" py={1}>
          <Text fontSize="sm" fontWeight="bold">
            Total:
          </Text>
          <Text fontSize="sm" fontWeight="bold">
            AED {grandTotal}
          </Text>
        </Box>
      </SummarySection>

      <ButtonContainer>
        <StyledButton onClick={() => setChekckOut(true)}>
          Checkout Cart
          <MdShoppingCartCheckout style={{ fontSize: "20px" }} />
        </StyledButton>
        <StyledButton1>
          <Link href="/online/shop">Continue Shopping</Link>
          <VscDebugContinueSmall style={{ fontSize: "20px" }} />
        </StyledButton1>
      </ButtonContainer>
      {/* ------------order placed popup----------- */}
      {checkout && <OrderPlacedPopup checkout={checkout} />}
    </OverviewContainer>
  );
};

export default KioskCartOverView;
