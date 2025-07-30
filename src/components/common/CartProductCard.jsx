"use client";
import React, { useCallback, useEffect, useState, useRef } from "react";
import {
  Flex,
  Image,
  Text,
  Button,
  Box,
  useMediaQuery,
  IconButton,
  Input,
  Select,
  useToast,
} from "@chakra-ui/react";
import { MdDelete } from "react-icons/md";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import { usePathname } from "next/navigation";
import Link from "next/link";
import ConfirmDialogue from "@/components/common/ConfirmDialogue";
import { AiOutlineMinusCircle, AiOutlinePlusCircle } from "react-icons/ai";

const useDebounce = (callback, delay) => {
  const timeoutRef = useRef(null);
  return useCallback(
    (...args) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  );
};

const CartProductCard = ({
  productId,
  imageUrl,
  title,
  description,
  rate,
  orderQty,
  productUnit,
  showRemoveButton = true,
  orderStatus,
  orderId,
  prc,
  itemUniqueId,
  setItemQuantityChange,
  oldRate,
  discountRate,
  AvailableQty,
  ItemProductOnRequest,
}) => {
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");
  const [quantity, setQuantity] = useState("1");
  const [selectedUnit, setSelectedUnit] = useState(productUnit);
  const [productCancelOpen, setProductCancelOpen] = useState(false);
  const [productReturned, setProductReturned] = useState(false);
  const [popUpText, setPopUpText] = useState("");
  const [priceOptions, setPriceOptions] = useState([]);
  const [offerPercentage, setOfferPercentage] = useState("");
  const [ProductOnRequest, setProductOnRequest] =
    useState(ItemProductOnRequest);

  const pathname = usePathname();
  const toast = useToast();
  const routeType = pathname?.split("/")[2];
  const { enqueueSnackbar } = useSnackbar();
  const { updateCartCount, updateRequestCount, setRefreshPage } =
    useCartContext();
  const { userId, isLoggedIn, hasToken } = useUserContext();

  useEffect(() => {
    setQuantity(orderQty);
    const parsedPrice = JSON.parse(prc || "[]");
    const uniquePrices = [
      ...new Map(
        parsedPrice?.map((item) => [item.STKPRICE_UNIT_DOCNO, item])
      ).values(),
    ];
    setPriceOptions(uniquePrices ?? []);
    setSelectedUnit(productUnit);
    setOfferPercentage(discountRate);
    setProductOnRequest(ItemProductOnRequest === 1);
  }, [hasToken, isLoggedIn, orderQty]);

  const updateProduct = async (
    qtyChange,
    action,
    unit = productUnit,
    price = rate
  ) => {
    if (userId) {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.post(
          "/api/secure_gate",
          {
            containerId: ["handleOrders"],
            customerID: userId,
            productCode: productId,
            orderQuantity: qtyChange,
            productRate: price,
            orderType:
              action === "remove"
                ? routeType === "request"
                  ? "request_cancel"
                  : "cancel"
                : action,
            productUnit: unit,
            productOnReq: routeType === "request" ? 1 : 0,
            uniqueEntryId: itemUniqueId,
          },
          {
            headers: {
              Authorization: token ? `Bearer ${token}` : "",
              "Content-Type": "application/json",
            },
          }
        );

        if (response?.data[0]?.data?.orders) {
          setRefreshPage();
          const cartData = response?.data[0]?.data?.orders?.Table;
          const requestData = response?.data[0]?.data?.orders?.Table1;
          setItemQuantityChange((prev) => !prev);
          routeType === "request"
            ? updateRequestCount(requestData.length)
            : updateCartCount(cartData.length);

          toast({
            title: "",
            description:
              action === "remove" ? "Item removed " : "Item Quantity Updated",
            status: "success",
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
      } catch (err) {
        toast({
          title: "",
          description: "Something went wrong",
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
    } else {
      try {
        const cart = JSON.parse(localStorage.getItem("guest_cart") || "[]");
        let updatedCart = cart?.map((item) => {
          if (
            item.productCode === productId &&
            item.productUnit === productUnit
          ) {
            switch (action) {
              case "qty_incr":
                return { ...item, orderQuantity: item.orderQuantity + 1 };
              case "qty_decr":
                return { ...item, orderQuantity: item.orderQuantity - 1 };
              case "manual_quantity_change":
                return { ...item, orderQuantity: qtyChange };
              case "unit_change":
                return {
                  ...item,
                  productUnit: unit,
                  STKPRICE_PRICE: price,
                  orderQuantity: 1,
                };
              default:
                return item;
            }
          }

          return item;
        });
        localStorage.setItem("guest_cart", JSON.stringify(updatedCart));
        if (action === "remove") {
          const updatedCart = cart?.filter(
            (item) =>
              !(
                item.productCode === productId &&
                item.productUnit === productUnit
              )
          );
          localStorage.setItem("guest_cart", JSON.stringify(updatedCart));

          toast({
            title: "",
            description: "Item removed",
            status: "success",
            duration: 2000,
            isClosable: true,
            position: "top-right",
            containerStyle: {
              marginTop: `${window.scrollY + 50}px`, // Position toast at current scroll position
            },
          });
        } else {
          toast({
            title: "",
            description: "Item updated",
            status: "success",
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

        setItemQuantityChange((prev) => !prev);
      } catch (error) {
        toast({
          title: "",
          description: "Error updating cart",
          status: "warning",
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
    }
  };

  const debouncedUpdate = useDebounce((newQty) => {
    updateProduct(newQty, "manual_quantity_change");
  }, 800);
  const handleQuantityChange = (e) => {
    const newQty = Math.round(Number(e.target.value));
    let changequnatity = newQty;
    if (!newQty || newQty < 1) {
      setQuantity(1);

      debouncedUpdate(1);
      return;
    }
    if (newQty > AvailableQty && !ProductOnRequest) {
      changequnatity = Math.round(Number(AvailableQty));
    } else {
      changequnatity = newQty;
    }
    setQuantity(changequnatity);
    debouncedUpdate(changequnatity);
  };

  const handleIncrement = () => {
    if (quantity >= AvailableQty && !ProductOnRequest) {
      toast({
        title: "",
        description: "Maximum available quantity reached",
        status: "error",
        duration: 4000,
        isClosable: true,
        position: "top-right",
        containerStyle: {
          marginTop: `${window.scrollY + 50}px`,
        },
      });
      return;
    } else {
      setQuantity((prev) => Number(prev) + 1);
      updateProduct(1, "qty_incr");
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
      updateProduct(1, "qty_decr");
    }
  };

  const handleUnitChange = (e) => {
    const newUnit = e.target.value;

    const selectedItem = priceOptions.find(
      (item) => item.STKPRICE_UNIT_DOCNO == newUnit
    );

    if (!selectedItem) return;

    const price =
      selectedItem?.STKPRICE_OFFER_PRICE || selectedItem?.STKPRICE_PRICE;
    const applyUnitChange = () => {
      setSelectedUnit(newUnit);
      const qty = ProductOnRequest ? quantity : 1;
      if (!ProductOnRequest) setQuantity(1);
      updateProduct(qty, "unit_change", newUnit, price);
    };

    if (isLoggedIn) {
      if (productUnit !== newUnit) {
        applyUnitChange();
      }
    } else {
      const guestCartArray = JSON.parse(
        localStorage.getItem("guest_cart") || "[]"
      );

      const isDuplicate =
        guestCartArray.filter((item) => item.productCode === productId).length >
        1;

      if (isDuplicate) {
        toast({
          title: "",
          description:
            "This product with selected unit already exists in your cart.",
          status: "error",
          duration: 4000,
          isClosable: true,
          position: "top-right",
          containerStyle: {
            marginTop: `${window.scrollY + 50}px`, // Position toast at current scroll position
          },
        });
      } else {
        applyUnitChange();
      }
    }
  };

  return (
    <Flex
      direction={isLargerThan480 ? "row" : "column"}
      w="full"
      gap={3}
      bg="white"
      rounded="md"
      p={4}
      boxShadow="sm"
      position="relative"
    >
      {oldRate > rate && (
        <Box
          position="absolute"
          top="0"
          left="0"
          bgGradient="linear(to-r, #3b82f6, #9333ea)" // Tailwind blue to violet
          color="white"
          fontSize="xs"
          fontWeight="extrabold"
          px={3}
          py={2}
          borderBottomRightRadius="lg"
          boxShadow="lg"
          zIndex="10"
          letterSpacing="wide"
          transform="rotate(-2deg)"
          animation="pulse 2s infinite"
        >
          {offerPercentage}% OFF
        </Box>
      )}

      <Flex display="flex" justifyContent="center">
        <Link href={`/online/product-details/${productId}/${description}`}>
          <Image
            src={imageUrl}
            alt={title}
            boxSize="150px"
            objectFit="contain"
            borderRadius="md"
            cursor="pointer"
            alignItems="center"
          />
        </Link>
      </Flex>
      <Flex direction="column" flex="1" p={2} gap={2}>
        <Text fontWeight="bold" fontSize="lg">
          {title}
        </Text>
        <Text fontSize="sm" color="gray.600">
          {description}
        </Text>
        <Flex alignItems="center" gap={2} width={isLargerThan480 && "25%"}>
          <IconButton
            icon={<AiOutlineMinusCircle />}
            onClick={handleDecrement}
            aria-label="Decrease"
            size="sm"
          />
          <Input
            type="number"
            size="sm"
            value={quantity}
            onChange={handleQuantityChange}
            textAlign="center"
            min="1"
          />
          <IconButton
            icon={<AiOutlinePlusCircle />}
            onClick={handleIncrement}
            aria-label="Increase"
            size="sm"
          />
        </Flex>
        <Flex
          justifyContent="space-between"
          flexDirection={isLargerThan480 ? "row" : "column"}
        >
          <Flex
            justifyContent="space-between"
            flexDirection="row"
            gap={2}
            alignItems="center"
          >
            <Text fontWeight="semibold">
              {oldRate > rate && (
                <Text
                  fontWeight="semibold"
                  fontSize="sm"
                  color="gray.500"
                  decoration="line-through"
                >
                  AED {(oldRate * quantity).toFixed(2)}
                </Text>
              )}

              <Text
                fontWeight="semibold"
                fontSize="sm"
                color={oldRate > rate && "red.500"}
              >
                AED {(rate * quantity).toFixed(2)}
              </Text>
            </Text>
            <Select
              value={selectedUnit}
              onChange={handleUnitChange}
              width="6rem"
            >
              {priceOptions.map((item, idx) => (
                <option key={idx} value={item.STKPRICE_UNIT_DOCNO}>
                  {item.STKPRICE_UNIT_DOCNO}
                </option>
              ))}
            </Select>
          </Flex>
          {showRemoveButton && (
            <Button
              marginTop={!isLargerThan480 && "2px"}
              colorScheme="red"
              size="sm"
              leftIcon={<MdDelete />}
              onClick={() => updateProduct(quantity, "remove")}
            >
              Remove Item
            </Button>
          )}
        </Flex>
      </Flex>
      <ConfirmDialogue
        cardItem={popUpText}
        extraText="This cannot be undone!"
        isOpen={productCancelOpen}
        onClose={() => setProductCancelOpen(false)}
        onConfirm={() => setProductReturned(true)}
        title="Cancel Item"
        body="Are you sure you want to cancel this item?"
        confirmText="Request cancellation"
        cancelText="No"
      />
    </Flex>
  );
};

export default CartProductCard;
