"use client";
import { Box, Image, Text, Button, Input, Flex } from "@chakra-ui/react";
import styles from "@/styles/styles";
import styled from "styled-components";
import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import GlassButton from "@/components/common/GlassButton";
import { Tooltip } from "@chakra-ui/react";
import { useMediaQuery } from "@chakra-ui/react";
import Link from "next/link";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const ProductCard = ({ product }) => {
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");

  // context
  const { userId, isLoggedIn } = useUserContext();
  const [submitData, setSubmitData] = useState({
    productCode: product?.STKMST_DOCNO,
    orderQuantity: 1,
    productRate: product?.STKPRICE_PRICE,
    orderType: "PUT",
  });

  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const { updateCartCount } = useCartContext();

  // functions
  const handleQuantityChange = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setSubmitData((prev) => ({
      ...prev,
      orderQuantity: Number(e.target.value),
    }));
  };

  const handleAddClick = async (e) => {
    e.preventDefault();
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
          updateCartCount(theData?.length);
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

  return (
    <div
    className={`flex flex-col p-2.5 sm:p-5 rounded-md overflow-hidden shadow-md
       transition-transform duration-200 ease-in-out bg-white lg:w-72 sm:w-60 w-80 `}
    style={{
      boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px", 
    }}
  >
      <Link href={`/online/product-details/${product.STKMST_DOCNO}/${product.STKMST_DESC}`}>
      <Image        
        src={product?.DED_FILE_NAME}
        alt={product?.STKMST_DESC}
        borderRadius="md"
        objectFit="contain"
        w="full"
        style={{ cursor: "pointer" }}
        className="lg:h-64 sm:h-60 h-72"
      />
      </Link>
      <styles.styledElements.FlexContainer
        fldir="column"
        height="100%"
      >
        <Tooltip label={product?.STKMST_DESC}>
          <h2
            style={{
              ...styles.textStyles.subheadingStyles,
              fontSize: !isLargerThan1024 && "12px",
              fontWeight: "500",
              //   maxHeight: isLargerThan1024 ? "50px" : "20px",
              whiteSpace: "wrap",
              textOverflow: "ellipsis",
              marginBottom: isLargerThan1024 ? "0" : "20px",
            }}
          >
            {product?.STKMST_DESC}
          </h2>
        </Tooltip>
        {/* {isLargerThan1024 && (
          <p
            style={{
              ...styles.textStyles.paragraphStyles,
              textAlign: "start",
              maxHeight: "20px",
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
            }}
          >
            {product?.STKMST_DESC}
          </p>
        )} */}

        <styles.styledElements.FlexContainer
          bgc="#D1E9F6"
          jc="center"
          p={styles.paddings.small}
          br={styles.radius.small}
          style={{
            fontSize: "14px",
            fontWeight: "bold",
            color: styles.colors.black[600],
          }}
          m="3px 0px"
        >
          AED {product?.STKPRICE_PRICE}
        </styles.styledElements.FlexContainer>
        <styles.styledElements.FlexContainer
          ai="center"
          jc="space-between"
          gap={isLargerThan1024 ? "0" : "10px"}
          fldir={isLargerThan1024 ? "row" : "column"}
        >
          {/* <IoIosRemove style={{ color: "#000",cursor:"pointer" }} /> */}
          <Input
            type="number"
            size="sm"
            placeholder="Qty"
            min="1"
            defaultValue="1"
            w={isLargerThan1024 ? "70px" : "100%"}
            textAlign="center"
            onChange={handleQuantityChange}
          />
          {/* <IoAddSharp style={{ color: "#000",cursor:"pointer" }} /> */}
          {/* <StyledButton onClick={handleAddClick}>Add to Cart</StyledButton> */}
          <GlassButton text="ADD TO CART" onClick={handleAddClick} />
        </styles.styledElements.FlexContainer>
      </styles.styledElements.FlexContainer>
    </div>
  );
};

export default ProductCard;
