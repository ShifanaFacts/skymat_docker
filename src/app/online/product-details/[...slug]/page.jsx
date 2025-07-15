"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import styled from "styled-components";
import styles from "@/styles/styles";
import ProductDetailsImage from "@/components/common/ProductDetailsImage";
import { MdAddShoppingCart } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";
import { IoArrowBackSharp } from "react-icons/io5";
import ProductCard from "@/components/common/ProductCard";
import {
  useMediaQuery,
  Select,
  Flex,
  IconButton,
  Input,
  useColorModeValue,
  Badge,
  ScaleFade,
  Text,
} from "@chakra-ui/react";
import { AiOutlineMinusCircle, AiOutlinePlusCircle } from "react-icons/ai";
import { useUserContext } from "@/contexts/UserContext";
import { useCartContext } from "@/contexts/CartContext";
import { useSnackbar } from "notistack";
import { useRouter } from "next/navigation";
import { FaTags } from "react-icons/fa";
import Head from "next/head";

const StyledButton = styled.button`
  width: ${(props) => props.width};
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: ${(props) => props.fs};
  background: ${(props) => props.background};
  color: ${styles.colors.white[100]};
  padding: 10px 40px;
  border-radius: ${styles.radius.small};
  gap: 10px;
  &:hover {
    background: ${(props) => props.hoverColor};
  }
`;

const StyledContainer = styled.div`
  display: flex;
  overflow-x: scroll;
  gap: 20px;
  padding: ${styles.paddings.large};
`;

const PriceButton = styled.button`
  appearance: none;
  background-color: #fafbfc;
  border: 1px solid rgba(27, 31, 35, 0.15);
  border-radius: 6px;
  box-shadow: rgba(27, 31, 35, 0.04) 0 1px 0,
    rgba(255, 255, 255, 0.25) 0 1px 0 inset;
  box-sizing: border-box;
  color: #24292e;
  display: inline-block;
  font-family: -apple-system, system-ui, "Segoe UI", Helvetica, Arial,
    sans-serif, "Apple Color Emoji", "Segoe UI Emoji";
  font-size: 18px;
  font-weight: 500;
  line-height: 20px;
  list-style: none;
  padding: 10px 22px;
  position: relative;
  transition: background-color 0.2s cubic-bezier(0.3, 0, 0.5, 1);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  vertical-align: middle;
  white-space: nowrap;
  word-wrap: break-word;
`;

const GoBackBtn = styled.button`
  display: flex;
  justify-content: center;
  gap: 6px;
  align-items: center;
  margin: 10px;
  padding: 8px;
  ${"" /* border: 1px solid grey; */}
  outline: none;
  font-size: 14px;
  border-radius: 3px;
  font-weight: 500;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 3px 0px,
    rgba(0, 0, 0, 0.06) 0px 1px 2px 0px;
  background-color: none;
`;
// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const page = () => {
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");
  const [buttonText, setButonText] = useState("Add To Cart");
  const [productDetails, setProductDetails] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [productVarientImage, setProductVarientImage] = useState(null);
  const [productOnRequest, setProductOnRequest] = useState(false);
  const [submitData, setSubmitData] = useState({
    productCode: null,
    orderQuantity: 1,
    orderType: "PUT",
    productUnit: null,
  });
  const [itemPrice, setItemPrice] = useState("");
  const [itemOldPrice, setItemOldPrice] = useState("");
  const [priceNqty, setPriceNqty] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [offerPercentage, setOfferPercentage] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("");
  const [savedAmount, setSavedAmount] = useState("");
  const [productAvailableQty, setProductAvailableQty] = useState(0);
  //
  const { isLoggedIn, userId } = useUserContext();
  const { slug } = useParams();
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const { updateCartCount, updateRequestCount } = useCartContext();

  const productId = slug?.[0];
  useEffect(() => {
    setSubmitData((prev) => {
      return { ...prev, productCode: productId };
    });

    getProductDetails(productId, userId);
  }, [isLoggedIn, productId]);

  const resetQuantity = () => {
    setSubmitData((prev) => {
      return {
        ...prev,
        orderQuantity: 1,
      };
    });
  };

  // dummy varient image url // call it from the ERP in production
  const varientImageArray = [
    {
      productId: "123",
      varientImages: ["", ""],
    },
  ];
  // functions
  const getProductDetails = async (productId, userId) => {
    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["getProductDetails"],
        loginId: userId ?? "",
        productId: productId,
      });

      if (response) {
        const theData = response?.data?.[0]?.data?.productdetails;
        setProductDetails(theData?.Table);
        setRelatedProducts(theData?.Table1);
        setProductOnRequest(
          theData?.Table?.[0]?.ProductOnRequest === 1 ? true : false
        );
        setProductVarientImage(theData?.Table?.[0]?.DED_FILE_NAME);

        const parsedPrice = JSON.parse(theData?.Table?.[0]?.prc);
        const ParsedJson = parsedPrice?.[0];
        if (ParsedJson) {
          setProductAvailableQty(ParsedJson?.AvailableQty ?? 0);
          setItemPrice(ParsedJson?.STKPRICE_PRICE);
          setItemOldPrice(ParsedJson?.STKPRICE_OLD_PRICE);
          setOfferPercentage(ParsedJson?.STKPRICE_DISCOUNT_PERCENT);
          setSavedAmount(ParsedJson?.STKPRICE_SAVED_AMOUNT);
          setSelectedUnit(ParsedJson?.STKPRICE_UNIT_DOCNO);
        }

        setSubmitData((prev) => {
          return {
            ...prev,
            productUnit: ParsedJson?.STKPRICE_UNIT_DOCNO,
          };
        });
        setPriceNqty(parsedPrice ?? []);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleAddToCartClick = async () => {
    if (!isLoggedIn) {
      if (quantity < 1) {
        alert("Please enter the required quantity!");
        return;
      }

      const guestCart = JSON.parse(localStorage.getItem("guest_cart") || "[]");
      const existingIndex = guestCart?.findIndex(
        (item) =>
          item.productCode === submitData.productCode &&
          item.productUnit === submitData.productUnit
      );

      if (existingIndex !== -1) {
        guestCart[existingIndex].orderQuantity += submitData.orderQuantity;
      } else {
        guestCart.push({
          ...submitData,
          productOnRequest: productOnRequest,
          STKPRICE_PRICE: itemPrice,
        });
      }
      localStorage.setItem("guest_cart", JSON.stringify(guestCart));

      const availableCartItems = guestCart.filter(
        (item) => item.productOnRequest === false
      );
      const availableRequestItems = guestCart.filter(
        (item) => item.productOnRequest === true
      );
      updateCartCount(availableCartItems?.length);
      updateRequestCount(availableRequestItems?.length);
      enqueueSnackbar("Item added to cart", {
        autoHideDuration: 4000,
        variant: "success",
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
      });
    }

    const token = localStorage.getItem("token");
    if (quantity < 1) {
      alert("Please enter the required quantity!");
      // toast({
      //   title: "Invalid Quantity",
      //   description: "Quantity should be greater than zero",
      //   status: "error",
      //   duration: 2000,
      //   isClosable: true,
      // });
      return;
    }

    // if (!token) {
    //   alert("Please login to place your order.");
    //   setTriedLogin(true);
    // }

    if (token == "Admin") {
      alert("Please login again to add item to cart");
    }
    if (token && token !== "Admin") {
      try {
        const response = await axios.post(
          "/api/secure_gate",
          {
            containerId: ["handleOrders"],
            ...submitData,
            productRate: Number(itemPrice),
            customerID: userId,
            productOnReq: productOnRequest ? 1 : 0,
            uniqueEntryId: productDetails?.SCLS_NEW_ID,
          },
          {
            headers: {
              Authorization: token ? `Bearer ${token}` : "",
              "Content-Type": "application/json",
            },
          }
        );
        if (response?.data?.[0]?.data?.orders) {
          const theData = response?.data?.[0]?.data?.orders;
          const cartData = theData?.Table;
          const requestedData = theData?.Table1;
          updateCartCount(cartData?.length);
          updateRequestCount(requestedData?.length);
          // setButtonText(productOnRequest ? "REQUESTED" : "ADDED TO CART");
          // setTimeout(() => {
          //   setButtonText(
          //     productOnRequest ? "REQUEST EARLY" : "ADD TO CART"
          //   );
          // }, 3000);
          // toast({
          //   title: "Item added to cart.",
          //   description: "Item added to cart.",
          //   status: "success",
          //   duration: 5000,
          //   isClosable: true,
          // });
          enqueueSnackbar(
            productOnRequest === 0
              ? "Item added to cart"
              : "Item added to Request Cart",
            {
              autoHideDuration: 4000,
              variant: "success",
            }
          );
        }
      } catch (err) {
        console.error("Error occurred while placing order: ", err);
      }
    } else {
      // setTriedLogin(true);
    }
  };
  // const handleAddToCartClick = async () => {
  //   if (!isLoggedIn) {
  //     // alert("Please login to place ordes.");
  //     const guestCart = JSON.parse(localStorage.getItem("guest_cart") || "[]");
  //     const existingIndex = guestCart?.findIndex(
  //       (item) => item.productCode === submitData.productCode
  //     );

  //     if (existingIndex !== -1) {
  //       guestCart[existingIndex].orderQuantity += submitData.orderQuantity;
  //     } else {
  //       guestCart?.push(submitData);
  //     }
  //     localStorage.setItem("guest_cart", JSON.stringify(guestCart));

  //     const availableCartItems = guestCart?.filter(
  //       (item) => item.orderType === "PUT"
  //     );
  //     updateCartCount(availableCartItems?.length);
  //     enqueueSnackbar("Item added to cart", {
  //       autoHideDuration: 4000,
  //       variant: "success",
  //       anchorOrigin: { vertical: "bottom", horizontal: "right" },
  //     });
  //     return;
  //   }
  //   if (isLoggedIn && userId) {
  //     try {
  //       const token = localStorage.getItem("token");

  //       const response = await axios.post(
  //         "/api/secure_gate",
  //         {
  //           containerId: ["handleOrders"],
  //           ...submitData,
  //           productRate: Number(itemPrice),
  //           customerID: userId,
  //         },
  //         {
  //           headers: {
  //             Authorization: token ? `Bearer ${token}` : "",
  //             "Content-Type": "application/json",
  //           },
  //         }
  //       );
  //       if (response?.data?.[0]?.data?.orders) {
  //         const theData = response?.data?.[0]?.data?.orders;
  //         updateCartCount(theData?.length);
  //         setButonText("Added to Cart");
  //         setTimeout(() => {
  //           setButonText("Add more");
  //         }, 3000);
  //         enqueueSnackbar("Item added to cart", {
  //           autoHideDuration: 3000,
  //           variant: "success",
  //           // anchorOrigin: { vertical: "bottom", horizontal: "center" },
  //         });
  //       }
  //     } catch (err) {
  //       console.error("Error occurred while placing order: ", err);
  //     }
  //   } else {
  //     setTriedLogin(true);
  //     enqueueSnackbar("Please login to place order", {
  //       autoHideDuration: 3000,
  //       variant: "error",
  //     });
  //   }
  // };
  //   varient images component
  const VarientImageComponent = () => {
    return varientImageArray?.map((item, groupIndex) => (
      <div key={groupIndex} className="flex flex-row gap-5 cursor-pointer">
        {item?.varientImages?.map((variantImage, imgIndex) => (
          <div
            key={imgIndex}
            className={`h-[70px] w-[70px] md:h-[100px]  md:w-[100px] box-border border-[1px] border-black object-cover 
                   hover:scale-105 shadow-md transition-transform duration-200 ease-in-out 
                   ${
                     productVarientImage === variantImage
                       ? "border-4px "
                       : "border-[1px]"
                   }`}
            onClick={() => setProductVarientImage(variantImage)}
          >
            <img
              src={variantImage ? variantImage : "/assets/icons/no-image.png"}
              alt="No image available"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    ));
  };
  //

  // SEO: Define meta tags based on category or dynamic product information
  const pageTitle = productDetails?.[0]?.STKMST_DESC
    ? `Product ${productDetails?.[0]?.STKMST_DESC}`
    : "Products details";
  const pageDescription = productDetails?.[0]?.STKMST_DESC
    ? `Details about ${productDetails?.[0]?.STKMST_DESC}.`
    : "Details about product.";

  const handleQuantityChange = (e) => {
    const raw = e.target.value;

    // Remove all decimal points and leading zeroes
    const selectedQunatity = Math.round(Number(raw));

    let value = selectedQunatity;

    if (value > productAvailableQty && productAvailableQty !== 0) {
      value = Math.round(Number(productAvailableQty));
    } else if (productAvailableQty === 0) {
      value = selectedQunatity;
    }

    setQuantity(value);
    setSubmitData((prev) => ({
      ...prev,
      orderQuantity: value,
    }));
  };

  // Increment and Decrement Handlers
  const handleIncrement = () => {
    if (quantity < productAvailableQty || productAvailableQty === 0) {
      setQuantity((prev) => prev + 1);
      setSubmitData((prev) => ({
        ...prev,
        orderQuantity: Math.round(quantity) + 1,
      }));
    }
  };
  const handleDecrement = () => {
    if (quantity > 0) {
      setQuantity((prev) => prev - 1);
      setSubmitData((prev) => ({
        ...prev,
        orderQuantity: quantity - 1,
      }));
    }
  };

  return (
    <>
      {/* SEO Tags */}
      {/* <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window?.location.href} />
        <meta property="og:image" content="path/to/your/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content="path/to/your/twitter-image.jpg" />

      </Head> */}
      {isLargerThan768 && (
        <GoBackBtn onClick={() => router.back()}>
          <IoArrowBackSharp style={{ fontSize: "22px" }} />
          GO BACK
        </GoBackBtn>
      )}
      <styles.styledElements.FlexContainer
        fldir={isLargerThan768 ? "row" : "column"}
        p={isLargerThan768 ? styles.paddings.large : styles.paddings.small}
        gap="20px"
        ai="center"
      >
        <ProductDetailsImage productVarientImage={productVarientImage} />
        {/* {!isLargerThan768 && <VarientImageComponent />} */}
        <styles.styledElements.FlexContainer
          fldir="column"
          width={isLargerThan768 ? "60%" : "100%"}
          gap={isLargerThan768 ? "20px" : "20px"}
          // shadow={styles.shadows.primary}
          p={isLargerThan768 ? styles.paddings.medium : styles.paddings.small}
        >
          <styles.styledElements.FlexContainer fldir="column">
            <h2
              style={{
                ...styles.textStyles.productDetailsTitle,
                margin: 0,
                fontSize: !isLargerThan480 ? "16px" : "32px",
              }}
            >
              {productDetails?.[0]?.STKMST_DESC ?? ""}
            </h2>
          </styles.styledElements.FlexContainer>
          <styles.styledElements.FlexContainer fldir="column" gap="10px">
            <p
              style={{
                ...styles.textStyles.paragraphStyles,
                textAlign: "justify",
                fontSize: !isLargerThan480 && "14px",
              }}
            >
              {productDetails?.[0]?.STKMST_DETAILS ?? ""}
            </p>
          </styles.styledElements.FlexContainer>
          <styles.styledElements.FlexContainer gap="5px">
            <span
              style={{
                fontSize: isLargerThan768 ? "22px" : "18px",
                fontWeight: "600",
                display: "flex",
                flexDirection: "row",
                gap: isLargerThan768 && "5px",
              }}
            >
              <PriceButton
                style={{
                  fontSize: !isLargerThan480 && "14px",
                  display: "flex",
                  flexDirection: "row",
                  gap: "5px",
                  color: offerPercentage && "red",
                }}
              >
                AED {Number(itemPrice)?.toFixed(2) ?? ""}
                {offerPercentage && (
                  <Text
                    fontWeight="medium"
                    textDecoration={offerPercentage && "line-through"}
                    color="gray.500"
                    fontSize={{ base: "xs", md: "md" }}
                    opacity={0.8}
                  >
                    AED {itemOldPrice}
                  </Text>
                )}
              </PriceButton>
              <Select
                backgroundColor="#fff"
                border="2px solid #F1F5F9"
                borderRadius="lg"
                textAlign="start"
                maxWidth={200}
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
                  setSelectedUnit(selectedQty);
                  resetQuantity();
                  setSubmitData((prev) => {
                    return {
                      ...prev,
                      productUnit: selectedQty,
                    };
                  });
                  const filteredPrice = priceNqty?.find(
                    (item) => item.STKPRICE_UNIT_DOCNO === selectedQty
                  );
                  const itemOldPrice = filteredPrice?.STKPRICE_OLD_PRICE;
                  const itemPrice = filteredPrice?.STKPRICE_PRICE;
                  if (filteredPrice) {
                    setItemPrice(itemPrice);
                    setItemOldPrice(itemOldPrice);
                    setOfferPercentage(
                      filteredPrice?.STKPRICE_DISCOUNT_PERCENT
                    );
                    setSavedAmount(filteredPrice?.STKPRICE_SAVED_AMOUNT);
                  }
                }}
              >
                {[
                  ...new Map(
                    priceNqty.map((item) => [item.STKPRICE_UNIT_DOCNO, item])
                  ).values(),
                ].map((item, i) => (
                  <option key={i} value={item.STKPRICE_UNIT_DOCNO}>
                    {item.STKPRICE_UNIT_DOCNO}
                  </option>
                ))}
                value={selectedUnit}
              </Select>
            </span>
          </styles.styledElements.FlexContainer>
          <ScaleFade
            initialScale={0.8}
            in={offerPercentage ? true : false}
            unmountOnExit
            display="flex"
            flexDirection="row"
            width="100%"
          >
            <Badge
              bgGradient="linear(to-r, red.500, red.600)"
              color="white"
              px={3}
              py={1}
              borderRadius="full"
              fontWeight="bold"
              fontSize={{ base: "xs", md: "sm" }}
              boxShadow="md"
              userSelect="none"
              cursor="default"
              _hover={{ transform: "scale(1.1)", transition: "0.3s ease" }}
              transition="transform 0.3s ease"
            >
              {offerPercentage}% OFF
            </Badge>
            <Badge
              colorScheme="green"
              variant="subtle"
              fontWeight="semibold"
              fontSize={{ base: "xs", md: "sm" }}
              px={2}
              py={1}
              borderRadius="md"
              display="inline-flex"
              alignItems="center"
              gap={1}
              m={1}
              userSelect="none"
            >
              <FaTags />
              You Save AED {savedAmount}
            </Badge>
          </ScaleFade>
          <Flex gap={3}>
            <Flex
              alignItems="center"
              gap="2"
              width="50%"
              justifyContent="space-between"
            >
              <IconButton
                icon={<AiOutlineMinusCircle />}
                onClick={handleDecrement}
                aria-label="Decrease quantity"
                size="sm"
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
                size="sm"
                variant="solid"
                backgroundColor="gray.200"
                color="gray.600"
                borderRadius="md"
                _hover={{ backgroundColor: "gray.300", color: "gray.700" }}
                _active={{ backgroundColor: "gray.400", color: "gray.800" }}
                boxShadow="sm"
              />
            </Flex>
            <styles.styledElements.FlexContainer
              ai="center"
              gap="10px"
              fldir={!isLargerThan768 && "column"}
            >
              {productDetails?.[0]?.ProductOnRequest === 1 && (
                <StyledButton
                  onClick={handleAddToCartClick}
                  background="#38a1db"
                  hoverColor="#2b91ca"
                  fs={isLargerThan768 ? "18px" : "14px"}
                  width={isLargerThan768 ? "auto" : "100%"}
                >
                  REQUEST TO ORDER
                </StyledButton>
              )}

              {productDetails?.[0]?.ProductOnRequest !== 1 && (
                <StyledButton
                  onClick={handleAddToCartClick}
                  background={
                    buttonText?.toLowerCase() == "add to cart"
                      ? "#38a1db"
                      : "green"
                  }
                  hoverColor="#2b91ca"
                  fs={isLargerThan768 ? "18px" : "14px"}
                  width={isLargerThan768 ? "auto" : "100%"}
                >
                  {buttonText}
                  <MdAddShoppingCart style={{ fontSize: "18px" }} />
                </StyledButton>
              )}
            </styles.styledElements.FlexContainer>
          </Flex>

          {/* {isLargerThan768 && <VarientImageComponent />} */}
        </styles.styledElements.FlexContainer>
      </styles.styledElements.FlexContainer>

      {/* Similar Products Section */}
      {/* <styles.styledElements.FlexContainer
        fldir="column"
        p={isLargerThan768 ? styles.paddings.xlarge : styles.paddings.medium}
      >
        <h3 style={styles.textStyles.headingStyles}>Related Products</h3>
        <StyledContainer>
          {relatedProducts &&
            relatedProducts?.map((item, index) => {
              return (
                <ProductCard
                  key={index}
                  imageUrl={item.imageUrl}
                  title={item.STK_GRP1_DESC}
                  description={item.STKMST_DESC}
                  price={item.STKPRICE_PRICE}
                />
              );
            })}
        </StyledContainer>
      </styles.styledElements.FlexContainer> */}
    </>
  );
};

export default page;
