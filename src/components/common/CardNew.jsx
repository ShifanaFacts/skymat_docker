"use client";
import {
  Box,
  Image,
  Text,
  Input,
  Flex,
  Tooltip,
  Button,
  IconButton,
  useMediaQuery,
  Select,
  Skeleton,
  background,
  useToast,
} from "@chakra-ui/react";
import { AiOutlineMinusCircle, AiOutlinePlusCircle } from "react-icons/ai";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import GlassButton from "@/components/common/GlassButton";
import Link from "next/link";
import { motion } from "framer-motion";
import { LuAlarmClock } from "react-icons/lu";
// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const ProductCard = ({ product, cardminWidth = null, id }) => {
  const [buttonText, setButtonText] = useState("ADD TO CART");
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");
  const { userId, isLoggedIn, setTriedLogin, userEmail } = useUserContext();
  const [submitData, setSubmitData] = useState({
    productCode: product?.STKMST_DOCNO,
    orderQuantity: 1,
    orderType: "PUT",
    productUnit: null,
  });
  const [quantity, setQuantity] = useState(1);

  const [itemPrice, setItemPrice] = useState("");
  const [itemOldPrice, setItemOldPrice] = useState("");
  const [priceNqty, setPriceNqty] = useState([]);
  const [productOnRequest, setProductOnRequest] = useState(false);
  const [showProductQty, setShowProductQty] = useState(false);
  const [productAvailableQty, setProductAvailableQty] = useState(0);
  const [selectedUnit, setSelectedUnit] = useState("");
  const [offerPercentage, setOfferPercentage] = useState("");
  const [itemavailableQuantity, setItemavailableQuantity] = useState("");

  const { enqueueSnackbar } = useSnackbar();
  const toast = useToast();
  const {
    updateCartCount,
    updateRequestCount,
    setRequestedProducts,
    setProducts,
  } = useCartContext();

  useEffect(() => {
    setShowProductQty(() => (product?.ShowProductQty == "1" ? false : true));
    // setProductAvailableQty(() =>
    //   product?.ProductAvailableQty ? product?.ProductAvailableQty : "0"
    // );
    setProductOnRequest(() => (product?.ProductOnRequest == 1 ? true : false));
    setQuantity(() => (product?.ProductOnRequest == 1 ? 0 : 1));
    setButtonText(() =>
      product?.ProductOnRequest == 0 ? "ADD TO CART" : "REQUEST TO ORDER"
    );

    const parsedPrice = JSON.parse(product?.prc || "[]");
    if (parsedPrice) {
      setProductAvailableQty(parsedPrice?.[0]?.AvailableQty ?? 0);
      const defaultUnit = parsedPrice[0]?.STKPRICE_UNIT_DOCNO;
      const itemPrice = parsedPrice?.[0]?.STKPRICE_PRICE;
      const itemOldPrice = parsedPrice?.[0]?.STKPRICE_OLD_PRICE;
      const itemavailableQuantity = parsedPrice?.[0]?.AvailableQty;
      setItemavailableQuantity(itemavailableQuantity);
      setItemPrice(itemPrice);
      setItemOldPrice(itemOldPrice);
      setSelectedUnit(defaultUnit);
      setOfferPercentage(parsedPrice?.[0]?.STKPRICE_DISCOUNT_PERCENT);
      setSubmitData((prev) => {
        return {
          ...prev,
          productUnit: defaultUnit,
        };
      });
      setPriceNqty(parsedPrice ?? []);
    }
  }, [product]);
  // useEffect(() => {
  //   // set default unit and price from first item
  //   const parsedPrice = JSON.parse(product?.prc);
  //   if (parsedPrice?.length > 0) {
  //     const defaultUnit = parsedPrice[0]?.STKPRICE_UNIT_DOCNO;
  //     const itemPrice = parsedPrice?.[0]?.STKPRICE_PRICE;
  //     const itemOldPrice = parsedPrice?.[0]?.STKPRICE_OLD_PRICE;
  //     setItemPrice(itemPrice);
  //     setItemOldPrice(itemOldPrice);
  //     setSelectedUnit(defaultUnit);
  //     setOfferPercentage(parsedPrice?.[0]?.STKPRICE_DISCOUNT_PERCENT);
  //   }
  // }, []);
  const resetQuantity = () => {
    setSubmitData((prev) => {
      return {
        ...prev,
        orderQuantity: 1,
      };
    });

    setQuantity(1);
  };
  const handleQuantityChange = (e) => {
    const raw = e.target.value;

    // Remove all decimal points and leading zeroes
    const selectedQunatity = Math.round(Number(raw));

    let value = selectedQunatity;

    if (!productOnRequest && value >= productAvailableQty) {
      value = Math.round(Number(productAvailableQty));
    } else {
      value = selectedQunatity;
    }

    setQuantity(value);
    setSubmitData((prev) => ({
      ...prev,
      orderQuantity: value,
    }));
  };

  // guest add to cart
  const handleAddClick = async () => {
    const token = localStorage.getItem("token");
    if (quantity < 1) {
      toast({
        title: "Invalid Quantity",
        description: "Quantity should be greater than zero",
        status: "error",
        duration: 2000,
        isClosable: true,
        duration: 4000,
        isClosable: true,
        position: "top-right",
        containerStyle: {
          marginTop: `${window.scrollY + 50}px`, // Position toast at current scroll position
        },
      });
      return;
    }

    if (token == "Admin") {
      toast({
        title: "",
        description: "Please login again to add item to cart",
        status: "error",
        duration: 2000,
        isClosable: true,
        duration: 4000,
        isClosable: true,
        position: "top-right",
        containerStyle: {
          marginTop: `${window.scrollY + 50}px`, // Position toast at current scroll position
        },
      });
    }
    if (token && userId) {
      try {
        const response = await axios.post(
          "/api/secure_gate",
          {
            containerId: ["handleOrders"],
            ...submitData,
            productRate: Number(itemPrice),
            customerID: userId,
            productOnReq: productOnRequest ? 1 : 0,
            uniqueEntryId: product?.SCLS_NEW_ID,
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
          const cartData = response?.data?.[0]?.data?.orders?.Table;
          const requestedData = response?.data?.[0]?.data?.orders?.Table1;
          const itemCountErrorMessage =
            response?.data?.[0]?.data?.orders?.Table3;
          updateCartCount(cartData?.length);
          updateRequestCount(requestedData?.length);
          toast({
            title: "",
            description: itemCountErrorMessage
              ? itemCountErrorMessage?.[0]?.ErrorMessage
              : productOnRequest
              ? "item added to request"
              : "Item added to cart",
            status: itemCountErrorMessage ? "error" : "success",
            duration: 4000,
            isClosable: true,
            position: "top-right",
            containerStyle: {
              marginTop: `${window.scrollY + 50}px`, // Position toast at current scroll position
            },
          });
        }
      } catch (err) {
        console.error("Error occurred while placing order: ", err);
      }
    } else {
      const guestCart = JSON.parse(localStorage.getItem("guest_cart") || "[]");
      const existingIndex = guestCart?.findIndex(
        (item) =>
          item.productCode === submitData.productCode &&
          item.productUnit === submitData.productUnit
      );

      const alreadyAddedQty =
        existingIndex !== -1 ? guestCart[existingIndex].orderQuantity : 0;
      const totalToAdd = alreadyAddedQty + submitData.orderQuantity;

      if (totalToAdd > productAvailableQty && !productOnRequest) {
        const adjustedQty =
          Math.round(Number(productAvailableQty)) -
          Math.round(Number(alreadyAddedQty));

        if (adjustedQty <= 0) {
          toast({
            title: "",
            description: "You've already added the maximum available quantity.",
            status: "error",
            duration: 4000,
            isClosable: true,
            position: "top-right",
            containerStyle: {
              marginTop: `${window.scrollY + 50}px`, // Position toast at current scroll position
            },
          });
          return;
        }

        submitData.orderQuantity = Math.round(Number(adjustedQty));
      }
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

      const availableCartItems = guestCart?.filter(
        (item) => item.productOnRequest === false
      );
      const availableRequestItems = guestCart?.filter(
        (item) => item.productOnRequest === true
      );
      updateCartCount(availableCartItems?.length);
      updateRequestCount(availableRequestItems?.length);

      toast({
        title: "",
        description: productOnRequest
          ? "item added to Request cart"
          : "Item added to cart",
        status: "success",
        duration: 4000,
        isClosable: true,
        position: "top-right",
        containerStyle: {
          marginTop: `${window.scrollY + 50}px`, // Position toast at current scroll position
        },
      });
    }

    // if (!token) {
    //   alert("Please login to place your order.");
    //   setTriedLogin(true);
    // }
  };

  // Increment and Decrement Handlers
  const handleIncrement = () => {
    if (quantity >= productAvailableQty && !productOnRequest) {
      return;
    } else {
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
    <Box
      id={id}
      className="flex flex-col p-2 md:p-4 rounded-lg shadow-md transition-transform duration-200 ease-in-out"
      backgroundColor="white"
      boxShadow="rgba(0, 0, 0, 0.08) 0px 4px 12px"
      borderRadius="12px"
      minW={cardminWidth && cardminWidth}
      maxW={isLargerThan1024 ? "280px" : "100%"}
      w="100%"
      // h="100%"
      overflow="hidden"
      style={{ position: "relative" }}
      // _hover={{ transform: "translateY(-2px)", boxShadow: "rgba(0, 0, 0, 0.12) 0px 8px 16px" }}
    >
      {/* Product Image */}

      {/* <div
        style={{
          position: "absolute",
          top: "10px",
          right: 0,
          background: "green",
          color: "#fff",
          padding: "5px 10px",
          borderTopLeftRadius: "15px",
          borderBottomLeftRadius: "15px",
          zIndex: "100",
        }}
      >
        New
      </div> */}
      {/* {productOnRequest && <PriceTag price="Back Soon" />} */}
      {productOnRequest ? (
        <span
          style={{
            position: "relative",
            top: "0",
            background: "#fff",
            width: "fit-content",
            padding: "5px 10px",
            fontSize: "10px",
            color: "red",
            border: "2px solid red",
            borderRadius: "6px",
            fontWeight: "500",
            zIndex: 90,
            textTransform: "uppercase",
          }}
        >
          Available upon request
        </span>
      ) : (
        <span
          style={{
            position: "relative",
            top: "0",
            background: "#fff",
            width: "fit-content",
            padding: "5px 10px",
            fontSize: "10px",
            color: "red",
            border: "2px solid red",
            borderRadius: "6px",
            fontWeight: "500",
            zIndex: 90,
            textTransform: "uppercase",
            visibility: "hidden",
          }}
        >
          Dummy
        </span>
      )}

      <Link
        href={`/online/product-details/${product.STKMST_DOCNO}/${product.STKMST_DESC}`}
        style={{ position: "relative" }}
        onClick={() => {
          sessionStorage.setItem("scroll-to-product", product.STKMST_DOCNO);
        }}
      >
        <Image
          src={product?.DED_FILE_NAME}
          loading="lazy"
          alt={product?.STKMST_DESC}
          borderRadius="lg"
          objectFit="contain"
          boxSize={isLargerThan480 ? "180px" : "90px"}
          mx="auto"
          mb="4"
          transition="transform 0.3s ease-in-out"
          _hover={{ transform: "scale(1.05)" }}
        />

        {/* Color Circle - Left Top */}
        {product?.STK_GRP8_UD_LABEL1 && (
          // <div
          //   style={{
          //     position: "absolute",
          //     top: "5px",
          //     left: "5px",
          //     width: isLargerThan480 ? "30px" : "20px",
          //     height: isLargerThan480 ? "30px" : "20px",
          //     background: product?.STK_GRP8_UD_LABEL1,
          //     borderRadius: "50%",
          //     boxShadow:
          //       "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px",
          //     zIndex: 10,
          //   }}
          // ></div>
          <div
            style={{
              position: "absolute",
              top: "0px",
              left: "0px",
              width: isLargerThan480 ? "25px" : "20px",
              height: isLargerThan480 ? "25px" : "20px",
              background: product?.STK_GRP8_UD_LABEL1 || "#ff5252", // fallback color
              borderRadius: "50%",
              border: "2px solid white",
              boxShadow: `
      0 0 0 3px rgba(255,255,255,0.5),
      0 4px 12px rgba(0,0,0,0.3),
      0 0 12px ${product?.STK_GRP8_UD_LABEL1 || "#ff5252"}
    `,
              transform: "scale(1)",
              transition: "all 0.3s ease",
              zIndex: 10,
              animation: "2s infinite ease-in-out",
            }}
          ></div>
        )}

        {/* Offer Tag - Right Top */}
        {itemOldPrice && (
          <motion.div
            initial={{ y: -50, rotate: -10, opacity: 0, skewY: -5 }}
            animate={{ y: 0, rotate: 0, opacity: 1, skewY: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              position: "absolute",
              top: "0px",
              right: "5px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: "linear-gradient(135deg, #f43f5e, #8b5cf6)",
              color: "#fff",
              padding: "2px 5px",
              fontSize: "14px",
              fontWeight: "bold",
              borderRadius: "20px",
              textTransform: "uppercase",
              boxShadow: "0 0 10px rgba(139, 92, 246, 0.7)",
              zIndex: 50,
              letterSpacing: "0.7px",
              animation: "pulseGlow 2s infinite",
            }}
          >
            <motion.span
              animate={{
                rotate: [0, -15, 15, -10, 10, -5, 5, 0],
                x: [0, -1.5, 1.5, -1.5, 1.5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <LuAlarmClock size={20} fontWeight={900} />
            </motion.span>
            {isLargerThan480
              ? `${offerPercentage}% OFF`
              : `-${offerPercentage}%`}
          </motion.div>
        )}
      </Link>

      {/* Product Info */}
      <Flex flexDirection="column" justifyContent="space-between" gap="2">
        {userId && userId == "ARRE02111" && (
          <Text
            fontSize={["xs", "sm"]}
            fontWeight="500"
            textAlign="start"
            color="#fff"
            background="#5062ac"
            width="fit-content"
            padding="3px 6px"
            borderRadius="3px"
            letterSpacing="1px"
            overflow="hidden"
            display="-webkit-box"
            WebkitBoxOrient="vertical"
          >
            {product?.STKMST_DOCNO}
          </Text>
        )}

        {/* Product Name */}
        <Tooltip label={product?.STKMST_DESC} hasArrow>
          <Text
            fontSize={["xs", "sm"]}
            fontWeight="500"
            textAlign="start"
            color="gray.700"
            overflow="hidden"
            display="-webkit-box"
            WebkitBoxOrient="vertical"
            minHeight={isLargerThan480 ? 65 : 35}
            maxHeight={65}
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "normal",
            }}
          >
            {product?.STKMST_DESC}
          </Text>
        </Tooltip>

        <Text
          fontWeight="500"
          textAlign="start"
          color="gray.600"
          fontSize="12px"
          overflow="hidden"
          display="-webkit-box"
          WebkitBoxOrient="vertical"
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "normal",
          }}
        >
          {product?.STKMST_COMPOSITION}
        </Text>

        {/* Price */}

        <Box
          backgroundColor="#F1F5F9"
          p="2"
          borderRadius="lg"
          textAlign="center"
          fontWeight="bold"
          fontSize={["sm", "md"]}
          color={itemOldPrice ? "red.500" : "#000"}
          display="flex"
          flexDirection="row"
          gap={3}
          justifyContent="center"
        >
          {itemOldPrice && (
            <Box>
              <Text
                as="span"
                fontWeight="bold"
                fontSize="sm"
                color="gray.500"
                textDecoration="line-through"
                mr="2"
              >
                {"AED" + Number(itemOldPrice)?.toFixed(2)}
              </Text>
            </Box>
          )}

          <Box>
            {itemPrice
              ? "AED" + Number(itemPrice)?.toFixed(2)
              : "Price not updated"}
          </Box>
        </Box>
        {showProductQty && (
          <p
            style={{
              display: "flex",
              justifyContent: "center",
              fontWeight: "500",
              color: "#000",
              fontSize: "12px",
              background: "#F1F5F9",
              padding: "4px 6px",
              borderRadius: "5px",
            }}
          >
            Available Quantity:{" "}
            {productOnRequest ? "0" : Math.round(productAvailableQty ?? 0) ?? 0}
          </p>
        )}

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
          _focus={{ borderColor: "blue.500", boxShadow: "0 0 0 1px blue.500" }}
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

            if (filteredPrice) {
              const itemOldPrice = filteredPrice?.STKPRICE_OLD_PRICE;
              const itemPrice = filteredPrice?.STKPRICE_PRICE;
              setItemPrice(itemPrice);
              setItemOldPrice(itemOldPrice);
              setProductAvailableQty(filteredPrice?.AvailableQty ?? 0);
              setOfferPercentage(filteredPrice?.STKPRICE_DISCOUNT_PERCENT);
            }
          }}
          value={selectedUnit}
        >
          {priceNqty?.map((item, i) => {
            return (
              <option key={i} value={item.STKPRICE_UNIT_DOCNO}>
                {item.STKPRICE_UNIT_DOCNO}
              </option>
            );
          })}
        </Select>

        {/* Quantity and Add to Cart */}
        <Flex flexDirection="column" gap="3" alignItems="center" mt="2">
          {/* Plus, Minus, and Input Quantity */}

          {/* {isLoggedIn && ( */}
          <Flex
            alignItems="center"
            gap="2"
            width="100%"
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
          {/* )} */}

          {
            // isLoggedIn &&
            (buttonText == "ADD TO CART" ||
              buttonText == "REQUEST TO ORDER") && (
              <GlassButton text={buttonText} onClick={handleAddClick} />
            )
          }
          {
            // isLoggedIn &&
            (buttonText == "ADDED TO CART" || buttonText == "REQUESTED") && (
              <div
                style={{
                  backgroundColor: "green",
                  color: "#fff",
                  padding: "10px",
                  fontSize: "14px",
                  borderRadius: "8px",
                  transition: "background-color 0.3s ease-in-out",
                  width: "100%",
                  border: "1px solid #fff",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontWeight: 600,
                }}
              >
                {buttonText}
              </div>
            )
          }
        </Flex>
      </Flex>
    </Box>
  );
};

export default ProductCard;

const PriceTag = ({ price }) => {
  const priceTagStyle = {
    display: "inline-block",
    width: "auto",
    height: "37px",
    backgroundColor: "red",
    borderRadius: "0px 6px 6px 0px",
    borderLeft: "1px solid red",
    marginLeft: "19px",
    position: "relative",
    color: "white",
    lineHeight: "38px",
    padding: "0 10px",
  };

  const triangleStyle = {
    content: '""',
    position: "absolute",
    display: "block",
    left: "-19px",
    width: 0,
    height: 0,
    borderTop: "19px solid transparent",
    borderBottom: "19px solid transparent",
    borderRight: "19px solid red",
  };

  const circleStyle = {
    content: '""',
    backgroundColor: "white",
    borderRadius: "50%",
    width: "4px",
    height: "4px",
    display: "block",
    position: "absolute",
    left: "-9px",
    top: "17px",
  };

  return (
    <div
      style={{
        transform: "rotate(25deg)",
        position: "absolute",
        top: "12px",
        right: 0,
        zIndex: 50,
      }}
    >
      <div style={priceTagStyle}>
        <span style={triangleStyle}></span>
        <span style={circleStyle}></span>
        <p style={{ fontSize: "12px" }}>{price}</p>
      </div>
    </div>
  );
};
