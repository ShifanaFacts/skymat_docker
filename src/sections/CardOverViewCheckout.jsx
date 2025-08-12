"use client";
import React, { useState } from "react";
import styled from "styled-components";
import {
  useMediaQuery,
  Text,
  Box,
  Button,
  Tooltip,
  useDisclosure,
} from "@chakra-ui/react";
import styles from "@/styles/styles";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useRouter } from "next/navigation";
import { VscDebugReverseContinue } from "react-icons/vsc";
import DeliveryAddressModal from "@/sections/CheckoutAddressComponents/DeliveryAddressModal";
import Link from "next/link";

// Styled components

const CheckoutOverViewContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 400px;
  @media (max-width: 576px) {
    width: 100%;
  }
`;
const OverviewContainer = styled(Box)`
  height: fit-content;
  padding: ${() => styles.paddings.medium};
  border-radius: ${() => styles.radius.small};
  box-shadow: ${() => styles.shadows.primary};
  position: sticky;
  background: ${() => styles.colors.white[100]};
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  &:hover {
    box-shadow: ${() => styles.shadows.primary};
  }
`;
const SummarySection = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 10px;
`;
const ButtonContainer = styled(Box)`
  margin-top: ${({ mt }) => mt};
  display: flex;
  flex-direction: column;
  gap: 10px;
`;
const DisabledButton = styled.button`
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
  background: rgb(226, 229, 241);
`;
const StyledButton = styled.button`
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
  width: 100%;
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
const PGAPI_URL = process.env.NEXT_PUBLIC_PGAPI_URL;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const CardOverViewCheckout = ({
  refreshPage,
  paymentMethod,
  setOrderPlacedStatus,
  setOrderPlacedDetails,
}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // context
  const {
    cartCount,
    cartSubTotal,
    tax,
    grandTotal,
    delry_loc_type,
    the_addr_UID,
    setAddressValid,
    addressValid,
    deliveryCharge,
  } = useCartContext();
  const { isLoggedIn, userId, hasValidAddress } = useUserContext();

  const { enqueueSnackbar } = useSnackbar();
  const { isOpen, onOpen, onClose } = useDisclosure();
  // functions
  const checkoutCart = async () => {
    setLoading(true);
    if (paymentMethod === "Debit/Credit Card") {
      try {
        const paymentLinkResponse = await axios.post(
          `${PGAPI_URL}/api/payment`,
          {
            userId: userId,
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const { ResponseCode, SMSLink, Txn_ID } =
          paymentLinkResponse?.data || {};

        const urlObj = new URL(SMSLink);
        const ipgId = urlObj?.hash?.replace("#/", "?")?.split("TransID=")?.[1];

        if (Txn_ID && Txn_ID !== "") {
          try {
            const token = localStorage.getItem("token");

            const saveTransactionIdResponse = await axios.post(
              "/api/secure_gate",
              {
                containerId: ["UpdateShoppingCart"],
                strUserId: userId,
                paymentMethod: paymentMethod,
                txnId: Txn_ID,
                ipgId: ipgId,
              },
              {
                headers: {
                  Authorization: token ? `Bearer ${token}` : "",
                  "Content-Type": "application/json",
                },
              }
            );

            // Log the update response for debugging purposes
            if (SMSLink) {
              // Redirect to payment link if available
              router.replace(SMSLink);
              setLoading(false);
            } else {
              setLoading(false);
              throw new Error("Payment link is missing");
            }
          } catch (err) {
            setLoading(false);
            console.error("Failed to save transaction ID:", err.message);
            enqueueSnackbar("Failed to save transaction ID. Please try again", {
              autoHideDuration: 3000,
              variant: "error",
              // anchorOrigin: { vertical: "bottom", horizontal: "center" },
            });
          }
        } else {
          setLoading(false);
          enqueueSnackbar("Failed to generate payment link. Please try again", {
            autoHideDuration: 3000,
            variant: "error",
            // anchorOrigin: { vertical: "bottom", horizontal: "center" },
          });
        }
      } catch (err) {
        setLoading(false);
        console.error("Error generating payment link:", err.message);
        enqueueSnackbar("Failed to generate payment link. Please try again", {
          autoHideDuration: 3000,
          variant: "error",
          // anchorOrigin: { vertical: "bottom", horizontal: "center" },
        });
      }
    }

    if (paymentMethod === "Cash On Delivery") {
      if (userId) {
        try {
          const token = localStorage.getItem("token");

          await axios.post(
            "/api/secure_gate",
            {
              containerId: ["UpdateShoppingCart"],
              strUserId: userId,
              paymentMethod: paymentMethod,
              txnId: "",
              ipgId: "",
            },
            {
              headers: {
                Authorization: token ? `Bearer ${token}` : "",
                "Content-Type": "application/json",
              },
            }
          );

          const response = await axios.post(
            "/api/secure_gate",
            {
              containerId: ["CheckoutCart"],
              strUserId: userId,
              strDeliveryDate: new Date().toISOString(),
              delry_loc_type: delry_loc_type,
              the_addr_UID: the_addr_UID,
            },
            {
              headers: {
                Authorization: token ? `Bearer ${token}` : "",
                "Content-Type": "application/json",
              },
            }
          );

          const checkoutStatus =
            response?.data?.[0]?.data?.checkoutcart?.Table?.[0]?.Checkoutstatus;

          if (checkoutStatus === 1) {
            setOrderPlacedStatus(true);
            setOrderPlacedDetails(response.data);
            enqueueSnackbar("Checkout successful", {
              autoHideDuration: 3000,
              variant: "success",
              // anchorOrigin: { vertical: "bottom", horizontal: "center" },
            });

            router.push("/online/cart");

            // Refresh the page after a successful checkout
            setTimeout(() => {
              refreshPage();
            }, 3000);
          } else {
            enqueueSnackbar("Checkout failed, please try again", {
              autoHideDuration: 3000,
              variant: "error",
              // anchorOrigin: { vertical: "bottom", horizontal: "center" },
            });
          }
        } catch (err) {
          console.error("Error during checkout:", err.message);
          enqueueSnackbar("Something went wrong. Please try again", {
            autoHideDuration: 3000,
            variant: "error",
            // anchorOrigin: { vertical: "bottom", horizontal: "center" },
          });
        }
      } else {
        enqueueSnackbar("Something went wrong. Please try again", {
          autoHideDuration: 3000,
          variant: "error",
          // anchorOrigin: { vertical: "bottom", horizontal: "center" },
        });
      }
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col w-full max-w-[400] sm:w-full">
      <div className="relative  bg-white transition-transform duration-200 ease-in-out shadow-lg hover:shadow-md p-4 rounded-sm">
        <SummarySection>
          <Text fontSize="md" fontWeight="bold" mb={2}>
            Order Summary
          </Text>
          <Box display="flex" justifyContent="space-between" py={1}>
            <Text fontSize="sm">Items:</Text>
            <Text fontSize="sm">{cartCount} Nos.</Text>
          </Box>
          <Box display="flex" justifyContent="space-between" py={1}>
            <Text fontSize="sm">Sub Total (Excl.tax):</Text>
            <Text fontSize="sm">
              AED {(grandTotal - (5 * grandTotal) / 100)?.toFixed(2)}
            </Text>
          </Box>
          <Box display="flex" justifyContent="space-between" py={1}>
            <Text fontSize="sm">Tax (5% VAT):</Text>
            <Text fontSize="sm">
              AED {((5 * grandTotal) / 100)?.toFixed(2)}
            </Text>
          </Box>
          {grandTotal > 0 && (
            <Box display="flex" justifyContent="space-between" py={1}>
              <Text fontSize="sm">Delivery Charge:</Text>
              <Text fontSize="sm">
                AED {Number(deliveryCharge)?.toFixed(2)}
              </Text>
            </Box>
          )}
          <Box display="flex" justifyContent="space-between" py={1}>
            <Text fontSize="sm" fontWeight="bold">
              Total (Incl.tax):
            </Text>
            <Text fontSize="sm" fontWeight="bold">
              AED {(Number(grandTotal) + Number(deliveryCharge))?.toFixed(2)}
            </Text>
          </Box>
        </SummarySection>
      </div>

      <ButtonContainer mt={isLargerThan576 ? "10px" : "4px"}>
        {paymentMethod ? (
          <StyledButton
            onClick={checkoutCart}
            // onClick={()=>router.push("/online/checkout")}
          >
            Place Order
          </StyledButton>
        ) : (
          <DisabledButton>
            Choose a payment method to place order
          </DisabledButton>
        )}
        <Link href="/online/cart">
          <StyledButton1>
            Back To Cart
            <VscDebugReverseContinue style={{ fontSize: "20px" }} />
          </StyledButton1>
        </Link>
      </ButtonContainer>
    </div>
  );
};

export default CardOverViewCheckout;
