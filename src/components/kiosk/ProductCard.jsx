"use client";

import React, { useState, forwardRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import styled from "styled-components";
import {
  Box,
  Text,
  useMediaQuery,
  Skeleton,
  Select,
  IconButton,
  Input,
} from "@chakra-ui/react";
import { MdAddShoppingCart } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";
import { FaRegMoneyBillAlt } from "react-icons/fa";
import { AiOutlineMinusCircle, AiOutlinePlusCircle } from "react-icons/ai"; // Import minus and plus icons
import { BsInboxes } from "react-icons/bs";
import styles from "@/styles/styles";
import { useUserContext } from "@/contexts/UserContext";
import { enqueueSnackbar } from "notistack";
import Link from "next/link";
import axios from "axios";
import { useCartContext } from "@/contexts/CartContext";
// Styled components
const CardWrapper = styled(Box)`
  background: #08080854;
  flexbasis: 200px;
  display: flex;
  flex-direction: column;
  min-width: 330px;
  max-width: 330px;
  box-shadow: ${styles.shadows.primary};
  padding: 10px;
  border-radius: ${styles.radius.small};
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: scale(1.02);
    box-shadow: ${styles.shadows.primary};
  }

  @media (max-width: 576px) {
    flex-direction: column;
    align-items: start;
    min-width: 100%;
  }
`;

const StyledImage = styled.img`
  width: 100%;
  height: 250px;
  border-radius: ${styles.radius.small};
  object-fit: contain;

  @media (max-width: 576px) {
    width: 100%;
  }
`;

const DescriptionContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
  justify-content: space-between;

  @media (max-width: 576px) {
    padding-left: 0;
  }
`;

const DetailBox = styled(Box)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  background: #fff;
  padding: ${styles.paddings.medium}; // Using styles
  border-radius: ${styles.radius.medium}; // Using styles
  box-shadow: ${styles.shadows.primary}; // Using styles
  font-size: 14px;
  font-weight: 600;
`;

const DynamicButton = styled.button`
  color: #fff;
  align-items: center;
  font-size: 16px;
  display: flex;
  justify-content: center;
  gap: 10px;
  border-radius: 5px;
  outline: none;
  border: none;
  padding: 10px 20px;
  transition: background-color 0.5s ease-in-out;
  background: ${(props) => props.bgc};

  &:hover {
    background: ${(props) => props.hvc};
  }
`;

const ProductCard = forwardRef(
  (
    { imageUrl, title, description, price, productCode, productRate, product },
    ref
  ) => {
    const router = useRouter();
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
    const [submitData, setSubmitData] = useState({
      productCode: productCode,
      orderQuantity: 1,
      orderType: "PUT",
      productUnit: null,
    });
    const [itemPrice, setItemPrice] = useState("");
    const [priceNqty, setPriceNqty] = useState([]);
    const [quantity, setQuantity] = useState(1);
    const [productOnRequest, setProductOnRequest] = useState(false);

    // context
    const { userId, isLoggedIn, setTriedLogin } = useUserContext();
    const { cartCount, updateCartCount } = useCartContext();

    //
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      const parsedPrice = JSON.parse(product?.prc);
      setItemPrice(parsedPrice?.[0]?.STKPRICE_PRICE);
      setProductOnRequest(() =>
        product?.ProductOnRequest == 1 ? true : false
      );
      setSubmitData((prev) => {
        return {
          ...prev,
          productUnit: parsedPrice?.[0]?.STKPRICE_UNIT,
        };
      });
      setPriceNqty(parsedPrice ?? []);
    }, [product]);

    const handleImageLoad = () => {
      setIsLoading(false);
    };
    // Constants
    const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
    const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;
    //
    const handleAddToCartClick = () => {
      if (isLoggedIn) {
        () => enqueueSnackbar("already logged in !");
      } else {
        () => enqueueSnackbar("please login to continue!");
      }
    };

    const handleQuantityChange = (e) => {
      const value = Number(e.target.value);
      setQuantity(value > 0 ? value : 1);
      setSubmitData((prev) => ({
        ...prev,
        orderQuantity: value,
      }));
    };

    const resetQuantity = () => {
      setSubmitData((prev) => {
        return {
          ...prev,
          orderQuantity: 1,
        };
      });

      setQuantity(1);
    };

    const handleAddClick = async (e) => {
      const tokenPresent = localStorage?.getItem("token");
      if (!tokenPresent) {
        alert("Please login to place your order.");
      }

      if (tokenPresent && tokenPresent !== "Admin") {
        try {
          const response = await axios.post(
            "/api/secure_gate",
            {
              containerId: ["handleOrders"],
              ...submitData,
              productRate: Number(itemPrice),
              customerID: userId,
            },
            {
              headers: {
                Authorization: token ? `Bearer ${tokenPresent}` : "",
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
              anchorOrigin: { vertical: "bottom", horizontal: "center" },
            });
          }
        } catch (err) {
          console.error("Error occured while placing order: ", err);
        }
      } else {
        setTriedLogin(true);
      }
    };

    // Increment and Decrement Handlers
    const handleIncrement = () => {
      setQuantity((prev) => prev + 1);
      setSubmitData((prev) => ({
        ...prev,
        orderQuantity: quantity + 1,
      }));
    };

    const handleDecrement = () => {
      if (quantity > 1) {
        setQuantity((prev) => prev - 1);
        setSubmitData((prev) => ({
          ...prev,
          orderQuantity: quantity - 1,
        }));
      }
    };
    if (productOnRequest) {
      return <></>;
    }
    return (
      <CardWrapper ref={ref}>
        <DescriptionContainer>
          <Box
            display="flex"
            justifyContent="center "
            background="#fff"
            borderRadius="3px"
          >
            {isLoading && (
              <Box position="relative" className="animate-pulse">
                <Skeleton height="250px" width="250px" border="1px solid">
                  <Box
                    position="absolute"
                    top="50%"
                    left="50%"
                    transform="translate(-50%, -50%)"
                    color="gray.500"
                    fontSize="lg"
                  >
                    <p>Loading...</p>
                  </Box>
                </Skeleton>
              </Box>
            )}
            <Link href={`/kiosk/product-details/${productCode}/${description}`}>
              <StyledImage
                src={imageUrl}
                alt={title}
                style={{ display: isLoading ? "none" : "block" }}
                onLoad={handleImageLoad}
              />
            </Link>
          </Box>
          <Box
            height="60px"
            overflow="visible"
            position="relative"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Text
              fontSize={isLargerThan576 ? "md" : "sm"}
              fontWeight="bold"
              color="#fff"
              margin="20px 0px"
              height="100%"
              display="flex"
              alignItems="center"
              justifyContent="center"
              whiteSpace="normal"
              lineHeight="1.2"
            >
              {title}
            </Text>
          </Box>
          <Box display="flex" flexDirection="column" gap="10px">
            <DetailBox>
              <Text
                style={{ display: "flex", gap: "5px", alignItems: "center" }}
              >
                <FaRegMoneyBillAlt /> Price:
              </Text>
              <Text>AED {Number(itemPrice)?.toFixed(2)}</Text>
            </DetailBox>

            <DetailBox style={{ padding: "0px" }}>
              {/* <Text
                style={{ display: "flex", gap: "5px", alignItems: "center" }}
              >
                <BsInboxes /> Stock:
              </Text>
              <Text>899</Text> */}
              <Select
                backgroundColor="#fff"
                border="2px solid #F1F5F9"
                borderRadius="lg"
                textAlign="start"
                fontWeight="500"
                fontSize={["sm", "md"]}
                color="gray.800"
                variant="filled" //
                _hover={{ backgroundColor: "#fff" }}
                _focus={{
                  borderColor: "blue.500",
                  boxShadow: "0 0 0 1px blue.500",
                }}
                onChange={(e) => {
                  const selectedQty = e.target.value;
                  resetQuantity();
                  const filteredPrice = priceNqty?.find(
                    (item) => item.STKPRICE_UNIT_DOCNO === selectedQty
                  );
                  if (filteredPrice) {
                    setItemPrice(filteredPrice.STKPRICE_PRICE);
                  }
                }}
              >
                {priceNqty?.map((item, i) => {
                  return (
                    <option key={i} value={item.STKPRICE_UNIT_DOCNO}>
                      {item.STKPRICE_UNIT_DOCNO}
                    </option>
                  );
                })}
              </Select>
            </DetailBox>
            <DetailBox
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
                padding: "5px",
              }}
            >
              <IconButton
                icon={<AiOutlineMinusCircle />}
                onClick={handleDecrement}
                aria-label="Decrease quantity"
                size="md"
                variant="solid"
                backgroundColor="gray.200"
                color="gray.600"
                borderRadius="md"
                _hover={{ backgroundColor: "gray.300", color: "gray.700" }}
                _active={{ backgroundColor: "gray.400", color: "gray.800" }}
                boxShadow="sm"
              />

              <Input
                type="number"
                size="sm"
                value={quantity}
                textAlign="center"
                onChange={handleQuantityChange}
                width="100%"
                min="1"
                borderRadius="md"
              />
              <IconButton
                icon={<AiOutlinePlusCircle />}
                onClick={handleIncrement}
                aria-label="Increase quantity"
                size="md"
                variant="solid"
                backgroundColor="gray.200"
                color="gray.600"
                borderRadius="md"
                _hover={{ backgroundColor: "gray.300", color: "gray.700" }}
                _active={{ backgroundColor: "gray.400", color: "gray.800" }}
                boxShadow="sm"
              />
            </DetailBox>
          </Box>

          <Box display="flex" flexDirection={"column"} gap="10px" mt="5px">
            <DynamicButton bgc="#38a1db" hvc="#218bc5" onClick={handleAddClick}>
              Add to cart
              <MdAddShoppingCart size="18px" />
            </DynamicButton>
            <DynamicButton bgc="#5b4595" hvc="#5538a1">
              Specifications
              <IoDocumentTextOutline size="18px" />
            </DynamicButton>
          </Box>
        </DescriptionContainer>
      </CardWrapper>
    );
  }
);
ProductCard.displayName = "ProductCard";
export default ProductCard;
