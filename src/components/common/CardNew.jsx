"use client";
import { Box, Image, Text, Button, Input, Flex } from "@chakra-ui/react";
import styles from "@/styles/styles";
import styled from "styled-components";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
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
  const [packageNprice, setPackageNprice] = useState([]);
  const [itemPrice, setItemPrice] = useState("");

  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const { updateCartCount } = useCartContext();
  const [quantity, setQuantity] = useState(1);
  // functions
  const parseJson = (jsonString) => JSON.parse(jsonString);

  useEffect(() => {
    const parsedPrice = parseJson(product?.prc);
    setPackageNprice(parsedPrice);
    setItemPrice(parsedPrice?.[0]?.STKPRICE_PRICE);
  }, [product]);

  const handleQuantityChange = (e) => {
   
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
    <div
      className={`flex flex-col 2xl:flex-col md:flex-row p-2.5 md:p-5 rounded-md overflow-hidden shadow-md
               transition-transform duration-200 ease-in-out bg-white sm:w-[16rem] w-full md:w-full 2xl:w-[17rem] items-center `}
      style={{
        boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
      }}
    >
      <Link
        href={`/online/product-details/${product.STKMST_DOCNO}/${product.STKMST_DESC}`}
      >
        <Image
          src={product?.DED_FILE_NAME}
          alt={product?.STKMST_DESC}
          borderRadius="md"
          objectFit="contain"
          boxSize={isLargerThan480  && "200px" }
          // w={!isLargerThan480  && "full" }
          style={{ cursor: "pointer" }}
          className="lg:h-64 sm:h-60 h-72"
        />
           </Link>
        <div className="flex flex-col h-full justify-center w-full">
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

          <Box display="flex" flexDirection="column" gap="10px">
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
            <div
            className="flex lg:flex-row flex-col gap-2 justify-between w-full"
             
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
            </div>
          </Box>
        </div>
      </div>
  
  );
};

export default ProductCard;
