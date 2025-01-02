"use client";

import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { MdShoppingCartCheckout } from "react-icons/md";
import { VscDebugContinueSmall } from "react-icons/vsc";
import {
  useMediaQuery,
  Text,
  Box,
  Button,
  background,
  Divider,
} from "@chakra-ui/react";
import styles from "@/styles/styles";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import OrderPlacedPopup from "@/components/kiosk/OrderPlacedPopup";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useRouter } from "next/navigation";
import Link from "next/link";
// Styled components

const StyledButtons = `w-full flex gap-5 justify-center 
items-center text-white text-[14px] rounded-[5px] cursor-pointer
outline-none border-none  transition-transform duration-200 ease-in-out rounded-md`;

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const KioskCartOverView = ({ refreshPage }) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  const router = useRouter();

  // context
  const { cartCount, cartSubTotal, tax, grandTotal } = useCartContext();
  const { isLoggedIn, userId, hasToken } = useUserContext();

  const { enqueueSnackbar } = useSnackbar();
  // hooks
  const [checkout, setChekckOut] = useState(false);
  const [orderNumber, setTheOrderNumber] = useState(null);

  //
  const checkoutCart = async () => {
    if (userId) {
      if (cartCount > 0) {
        try {
          const token = localStorage.getItem('token'); 

          const response = await axios.post(
            '/api/secure_gate',
            {
              containerId: ["CheckoutCart"],
              strUserId: userId,
              strDeliveryDate: new Date(),
              delry_loc_type: "PPM",
              the_addr_UID: "PPM-1000",
            },
            {
              headers: {
                Authorization: token ? `Bearer ${token}` : '',
                "Content-Type": "application/json",
              },
            }
          );

          if (
            response?.data?.[0]?.data?.checkoutcart?.Table?.[0]
              ?.Checkoutstatus == 1
          ) {
            const responseData = response?.data?.[0]?.data?.checkoutcart;
            setChekckOut(true);
            setTheOrderNumber(responseData?.Table3[0]?.Order_Number);
            enqueueSnackbar("Checkout successful", {
              autoHideDuration: 3000,
              variant: "success",
              // anchorOrigin: { vertical: "bottom", horizontal: "center" },
            });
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
          enqueueSnackbar("Something went wrong", {
            autoHideDuration: 3000,
            variant: "error",
            // anchorOrigin: { vertical: "bottom", horizontal: "center" },
          });
        }
      } else {
        enqueueSnackbar("Cart Empty", {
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
  };

  return (
    <div className=" rounded-md shadow-md  p-4 flex flex-col  gap-4 bg-white transition-transform duration-200 ease-in-out hover:shadow-lg">
      <div className="flex flex-col gap-2 ">
        <Text fontSize="lg" fontWeight="bold" mb={2}>
          CART TOTALS
        </Text>
        <Box display="flex" justifyContent="space-between" py={1}>
          <Text fontSize="sm">Items:</Text>
          <Text fontSize="sm">{cartCount} Nos.</Text>
        </Box>
        <Divider />
        <Box display="flex" justifyContent="space-between" py={1}>
          <Text fontSize="sm">Sub Total (Excl.tax):</Text>
          <Text fontSize="sm">
            AED {(grandTotal - (5 * grandTotal) / 100)?.toFixed(2)}
          </Text>
        </Box>
        <Divider />
        <Box display="flex" justifyContent="space-between" py={1}>
          <Text fontSize="sm">Tax (5% VAT):</Text>
          <Text fontSize="sm">AED {((5 * grandTotal) / 100)?.toFixed(2)}</Text>
        </Box>
        <Divider />
        <Box display="flex" justifyContent="space-between" py={1}>
          <Text fontSize="sm" fontWeight="bold">
            Total (Incl.tax):
          </Text>
          <Text fontSize="sm" fontWeight="bold">
            AED {grandTotal?.toFixed(2)}
          </Text>
        </Box>
      </div>

      <div className="flex flex-col gap-2">
        {hasToken && (
          <div
            className={`${StyledButtons} kiosk-checkout-gradient py-20`}
            onClick={checkoutCart}
          >
            Checkout Cart
            <MdShoppingCartCheckout style={{ fontSize: "20px" }} />
          </div>
        )}
        <div className={`${StyledButtons} kiosk-continue-gradient py-20`}>
          <Link href="/online/shop">Continue Shopping</Link>
          <VscDebugContinueSmall style={{ fontSize: "20px" }} />
        </div>
      </div>
      {/* ------------order placed popup----------- */}
      {checkout && (
        <OrderPlacedPopup checkout={checkout} orderNumber={orderNumber} />
      )}
    </div>
  );
};

export default KioskCartOverView;
