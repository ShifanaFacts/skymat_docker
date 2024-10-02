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
import { GoPlusCircle } from "react-icons/go";
import { AiOutlineMinusCircle } from "react-icons/ai";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;  
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const ProductCard = ({ product }) => {
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");
  const [isLargerThan1536] = useMediaQuery("(min-width: 1536px)");
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");
  // context
  const { userId, isLoggedIn, setTriedLogin } = useUserContext();
  const [submitData, setSubmitData] = useState({
    productCode: product?.STKMST_DOCNO,
    orderQuantity: 1,
    productRate: product?.STKPRICE_PRICE,
    orderType: "PUT",
  });

  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const { updateCartCount } = useCartContext();
  const [quantity, setQuantity] = useState(1);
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
      setTriedLogin(true);
      enqueueSnackbar("Please login to place order", {
        autoHideDuration: 3000,
        variant: "error",
      });
    }
  };
  // 
    // Increment the quantity
    const handleIncrement = () => {
      setQuantity(prev => prev + 1);
    };
  
    // Decrement the quantity
    const handleDecrement = () => {
      setQuantity(prev => (prev > 1 ? prev - 1 : 1));
    };
  // 

  return (
   
      <div  className={`flex flex-col xl:flex-col md:flex-row p-2.5 md:p-5 rounded-md overflow-hidden shadow-md  xl:h-[400px]
               transition-transform duration-200 ease-in-out bg-white sm:w-[16rem] w-full md:w-full xl:w-[17rem] items-center `}
        style={{ boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px" }}>
        <Link href={`/online/product-details/${product.STKMST_DOCNO}/${product.STKMST_DESC}`}>
        <Image
          src={product?.DED_FILE_NAME}
          alt={product?.STKMST_DESC}
          borderRadius="md"
          objectFit="contain"
          boxSize={isLargerThan480  && "200px" }
          style={{ cursor: "pointer" }}
          className="lg:h-64 sm:h-60 h-72"
        />
           </Link>
        <div className="flex flex-col  justify-center w-full">
          <Tooltip label={product?.STKMST_DESC}>
            <h2
              style={{
                ...styles.textStyles.subheadingStyles,
                fontSize: (isLargerThan480 || isLargerThan1536) ? "15px" : "20px",
                fontWeight: "500",
                marginBottom: isLargerThan1024 ? "0" : "20px",
                maxWidth:"100%" ,
              }}
            >
              {isLargerThan1536
                ? product?.STKMST_DESC?.length > 30
                  ? `${product.STKMST_DESC.slice(0, 30)}...`
                  : product?.STKMST_DESC
                : product?.STKMST_DESC}

              {/* Truncate text beyond 10 characters */}
            </h2>
          </Tooltip>

          <div className="flex flex-col gap-4" >
            <div className=" flex flex-col  p-2 rounded-md justify-center items-center"
              style={{
                fontSize: "14px",
                fontWeight: "bold",
                color: styles.colors.black[600],
                background:"#D1E9F6"
              }}
              m="3px 0px"
            >
              AED {product?.STKPRICE_PRICE}
            </div>
            <div  className="flex  flex-col sm:flex-row xl:flex-col   gap-4 justify-between w-full" >
             <div className="flex flex-row justify-center gap-6">
            <Button onClick={handleDecrement} size="sm">
            <AiOutlineMinusCircle />
            </Button>
            <Input
              type="number"
              size="sm"
              value={quantity}
              onChange={(e) => handleQuantityChange(Number(e.target.value))}
              textAlign="center"
              width="70px"
              min="1"
            />
            <Button onClick={handleIncrement} size="sm">
              <GoPlusCircle />
            </Button>
          </div>
              {/* <StyledButton onClick={handleAddClick}>Add to Cart</StyledButton> */}
              <GlassButton text="ADD TO CART" onClick={handleAddClick} />
            </div>
          </div>
        </div>
      </div>
  
  );
};

export default ProductCard;
