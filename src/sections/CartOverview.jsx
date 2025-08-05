"use client";
import React, { useEffect } from "react";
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
import Link from "next/link";
// Styled components

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const CartOverview = ({}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  const router = useRouter();

  // context

  const { cartCount, cartSubTotal, tax, grandTotal, deliveryCharge } =
    useCartContext();
  const { isLoggedIn, userId, setTriedLogin } = useUserContext();

  const { enqueueSnackbar } = useSnackbar();
  useEffect(() => {}, [grandTotal]);
  const CartItemsCheckout = () => {
    if (isLoggedIn && userId) {
      router.push("/online/checkout");
    } else {
      setTriedLogin(true);
    }
  };
  return (
    <div
      className="w-full px-4 py-2 rounded-md sticky bg-white  transition-transform duration-200 ease-in-out shadow-lg"
      style={{ boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px" }}
    >
      <div className="SummarySection">
        <Text fontSize="lg" fontWeight="bold" mb={2}>
          CART TOTALS
        </Text>
        <Box display="flex" justifyContent="space-between">
          <Text fontSize="sm">Items:</Text>
          <Text fontSize="sm">{cartCount} Nos.</Text>
        </Box>
        <Box display="flex" justifyContent="space-between">
          <Text fontSize="sm">Sub Total (Excl.tax):</Text>
          <Text fontSize="sm">
            AED {(grandTotal - (5 * grandTotal) / 100)?.toFixed(2)}
          </Text>
        </Box>
        <Box display="flex" justifyContent="space-between">
          <Text fontSize="sm">Tax (5% VAT):</Text>
          <Text fontSize="sm">AED {((5 * grandTotal) / 100)?.toFixed(2)}</Text>
        </Box>
        {Number(grandTotal) > 0 && (
          <Box display="flex" justifyContent="space-between">
            <Text fontSize="sm">Delivery Charge:</Text>
            <Text fontSize="sm">AED {Number(deliveryCharge)?.toFixed(2)}</Text>
          </Box>
        )}

        <Box display="flex" justifyContent="space-between">
          <Text fontSize="sm" fontWeight="bold">
            Total (Incl.tax):
          </Text>
          <Text fontSize="sm" fontWeight="bold">
            AED{" "}
            {Number(grandTotal) > 0
              ? (Number(grandTotal) + Number(deliveryCharge))?.toFixed(2)
              : Number(grandTotal)?.toFixed(2)}
          </Text>
        </Box>
      </div>

      <div className="ButtonContainer">
        {cartCount > 0 && (
          <div
            className="StyledButton"
            style={{ cursor: "pointer" }}
            onClick={() => CartItemsCheckout()}
          >
            Checkout Cart
            <MdShoppingCartCheckout style={{ fontSize: "20px" }} />
          </div>
        )}
        <div className="StyledButton1">
          <Link prefetch={true} href="/online/shop">
            Continue Shopping
          </Link>
          <VscDebugContinueSmall style={{ fontSize: "20px" }} />
        </div>
      </div>
    </div>
  );
};

export default CartOverview;
