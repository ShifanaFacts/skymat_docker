"use client";
import React from "react";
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

// constants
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

  // context
  const { cartCount, cartSubTotal, tax, grandTotal } = useCartContext();
  const { enqueueSnackbar } = useSnackbar();
  // functions
  const paymentTypes = [
    { Id: 0, Icon: <FaCreditCard />, PaymentType: "Debit/Credit Card" },
    // {
    //   Id: 1,
    //   Icon: <BsCash />,
    //   PaymentType: "Cash On Delivery",
    //   color: "#6FA059",
    // },
  ];

  // payment type selection
  const paymentTypeSelection = (item) => {
    if (cartCount > 0) {
      setPaymentMethod(item.PaymentType);
    } else {
      enqueueSnackbar("Cart is Empty", {
        autoHideDuration: 3000,
        variant: "success",
        // anchorOrigin: { vertical: "bottom", horizontal: "center" },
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
        {paymentTypes?.length > 0 &&
          paymentTypes?.map((item, index) => (
            <motion.div
              whileTap={{ scale: 0.5 }}
              animate={{ scale: [1, 1.01, 1] }}
              whileHover={{ scale: 1 }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
              style={{ width: "100%" }}
            >
              <styles.styledElements.FlexContainer
                style={{ cursor: "pointer" }}
                bgc="#514295"
                // bgc={paymentMethod === item.PaymentType ? "#514295" : "#fff"}
                color="#fff"
                // color={paymentMethod === item.PaymentType && "#fff"}
                br={styles.radius.small}
                p={styles.paddings.medium}
                shadow={styles.shadows.primary}
                ai="center"
                gap="10px"
                key={index}
                paymentMethod={item.PaymentType}
                jc="center"
                onClick={() => paymentTypeSelection(item)}
              >
                {item.Icon}
                <Box display="flex" justifyContent="space-between" py={1}>
                  <Text
                    fontSize="sm"
                    fontWeight="500"
                    color={paymentMethod == item.PaymentType && "#fff"}
                  >
                    {item.PaymentType}
                  </Text>
                </Box>
              </styles.styledElements.FlexContainer>
            </motion.div>
          ))}
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default CheckoutPaymentTypes;
