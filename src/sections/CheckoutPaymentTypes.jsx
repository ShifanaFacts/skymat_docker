"use client";
import React, { useEffect } from "react";
import styled from "styled-components";
import { useMediaQuery, Text, Box } from "@chakra-ui/react";
import styles from "@/styles/styles";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useRouter } from "next/navigation";
import { FaCreditCard } from "react-icons/fa";
import { BsCash } from "react-icons/bs";
import { motion } from "framer-motion";
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;
const CheckoutPaymentTypes = ({
  refreshPage,
  setPaymentMethod,
  paymentMethod,
}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");
  const router = useRouter();
  const { cartCount, cartSubTotal, tax, grandTotal } = useCartContext();
  const { enqueueSnackbar } = useSnackbar();

  const paymentTypes = [
    { Id: 0, Icon: <FaCreditCard />, PaymentType: "Debit/Credit Card" },
    // { Id: 1, Icon: <BsCash />, PaymentType: "Cash On Delivery" },
  ];

  // Auto-select if only one payment method
  useEffect(() => {
    if (paymentTypes.length === 1) {
      setPaymentMethod(paymentTypes[0].PaymentType);
    }
  }, [paymentTypes]);

  const paymentTypeSelection = (item) => {
    if (cartCount > 0) {
      setPaymentMethod(item.PaymentType);
    } else {
      enqueueSnackbar("Cart is empty", {
        autoHideDuration: 3000,
        variant: "warning",
      });
    }
  };

  return (
    <styles.styledElements.FlexContainer
      fldir="column"
      style={{ marginBottom: "20px" }}
    >
      <h2 style={styles.textStyles.subHeadingStyles}>Choose Payment Method</h2>

      <styles.styledElements.FlexContainer
        gap="10px"
        fldir={isLargerThan768 ? "row" : "column"}
      >
        {paymentTypes.map((item, index) => {
          const isSelected = paymentMethod === item.PaymentType;
          return (
            <motion.div
              key={index}
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ width: "100%" }}
              onClick={() => paymentTypeSelection(item)}
            >
              <styles.styledElements.FlexContainer
                style={{
                  cursor: "pointer",
                  background: isSelected
                    ? "linear-gradient(to right, #4580C2, #5752A0)"
                    : "#f9f9f9",
                  color: isSelected ? "#fff" : "#333",
                  border: isSelected
                    ? "2px solid linear-gradient(to right, #6366F1, #8B5CF6)"
                    : "1px solid #ddd",
                  transition: "all 0.3s ease",
                }}
                br={styles.radius.small}
                p={styles.paddings.medium}
                ai="center"
                gap="10px"
                jc="center"
              >
                <Box fontSize="xl">{item.Icon}</Box>
                <Text
                  fontSize="sm"
                  fontWeight="600"
                  color={isSelected ? "#fff" : "#333"}
                >
                  {item.PaymentType}
                </Text>
              </styles.styledElements.FlexContainer>
            </motion.div>
          );
        })}
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default CheckoutPaymentTypes;
