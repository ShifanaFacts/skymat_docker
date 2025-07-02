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
} from "@chakra-ui/react";

import { MdDelete } from "react-icons/md";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import { usePathname } from "next/navigation";
import Link from "next/link";
import ConfirmDialogue from "@/components/common/ConfirmDialogue";
import { AiOutlineMinusCircle, AiOutlinePlusCircle } from "react-icons/ai"; // Import minus and plus icons
import { Column } from "primereact/column";
import { LuLoaderCircle } from "react-icons/lu";
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const useDebounce = (callback, delay) => {
  const timeoutRef = useRef(null);

  return useCallback(
    (...args) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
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
  itemIndex,
  prc,
  itemUniqueId,
  setItemQuantityChange,
  itemQuantityChange,
}) => {
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");
  const [quantity, setQuantity] = useState(orderQty);
  const [productCancelOpen, setProductCancelOpen] = useState(false);
  const [theItemCanceled, setTheItemsCanceled] = useState(false);
  const [productReturned, setProductReturned] = useState(false);
  const [thePopUpText, setThePopUpText] = useState("");
  const [priceNqty, setPriceNqty] = useState([]);
  const [guestQuantity, setGuestQuantity] = useState(orderQty);

  const pathname = usePathname();
  const splitTheUrl = pathname?.split("/")[2];
  const { enqueueSnackbar } = useSnackbar();
  const { updateCartCount, updateRequestCount, setRefreshPage } =
    useCartContext();
  const { userId, isLoggedIn, hasToken } = useUserContext();
  useEffect(() => {
    setQuantity(orderQty);
    const parsedPrice = JSON.parse(prc || "[]");
    const unitPrice = [
      ...new Map(
        parsedPrice?.map((item) => [item.STKPRICE_UNIT_DOCNO, item])
      ).values(),
    ];

    setPriceNqty(unitPrice ?? []);
  }, [hasToken, isLoggedIn]);
  const productItemsActions = async (
    id,
    quantityChange,
    actionType,
    selectedQty,
    qtyPrice
  ) => {
    const removeItemType =
      splitTheUrl === "request" ? "request_cancel" : "cancel";

    if (userId) {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.post(
          "/api/secure_gate",
          {
            containerId: ["handleOrders"],
            customerID: userId,
            productCode: id,
            orderQuantity: quantityChange,
            productRate: qtyPrice ? qtyPrice : rate,
            orderType: actionType == "remove" ? removeItemType : actionType,
            productUnit: selectedQty ? selectedQty : productUnit,
            productOnReq: splitTheUrl === "request" ? 1 : 0,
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
          const thCarteData = response?.data[0]?.data?.orders?.Table;
          const theRequestData = response?.data[0]?.data?.orders?.Table1;
          const cartOverView = response?.data[0]?.data?.orders?.Table2;
          setItemQuantityChange((prev) => !prev);
          splitTheUrl === "request"
            ? updateRequestCount(theRequestData.length)
            : updateCartCount(thCarteData.length);

          if (actionType === "remove") {
            enqueueSnackbar(
              splitTheUrl === "cart"
                ? "Item removed from cart"
                : "Item removed from request cart",
              {
                autoHideDuration: 3000,
                variant: "success",
                // anchorOrigin: { vertical: "bottom", horizontal: "center" },
              }
            );
          } else {
            enqueueSnackbar("Item Quantity Updated", {
              autoHideDuration: 3000,
              variant: "success",
              // anchorOrigin: { vertical: "bottom", horizontal: "center" },
            });
          }
        }
      } catch (err) {
        enqueueSnackbar(`Something went wrong ${err}`, {
          autoHideDuration: 3000,
          variant: "error",
          // anchorOrigin: { vertical: "bottom", horizontal: "center" },
        });
      }
    } else {
      // Guest user cart handling
      try {
        const guestCartArray = JSON.parse(
          localStorage.getItem("guest_cart") || "[]"
        );
        if (guestCartArray) {
          let updatedCart = [];

          if (actionType === "remove") {
            updatedCart = guestCartArray?.filter(
              (item) => item.productCode !== id
            );

            enqueueSnackbar("Item removed from cart", {
              autoHideDuration: 3000,
              variant: "success",
            });
          } else if (actionType === "qty_decr") {
            updatedCart = guestCartArray?.map((item) => {
              if (item.productCode === id) {
                const guestnewQty = item.orderQuantity - 1;
                if (item.productCode === productId) {
                  setGuestQuantity(guestnewQty);
                }
                return {
                  ...item,
                  orderQuantity: guestnewQty,
                };
              }
              return item;
            });

            enqueueSnackbar("Item quantity updated ", {
              autoHideDuration: 3000,
              variant: "success",
            });
          } else if (actionType === "qty_incr") {
            updatedCart = guestCartArray?.map((item) => {
              if (item.productCode === id) {
                const guestnewQty = item.orderQuantity + quantityChange;
                if (item.productCode === productId) {
                  setGuestQuantity(guestnewQty);
                }
                return {
                  ...item,
                  orderQuantity: guestnewQty,
                };
              }
              return item;
            });

            // localStorage.setItem("guest_cart", JSON.stringify(updatedCart));
            // setItemQuantityChange((prev) => !prev);
            enqueueSnackbar("Item quantity updated ", {
              autoHideDuration: 3000,
              variant: "success",
            });
          } else if (actionType === "manual_quantity_change") {
            updatedCart = guestCartArray?.map((item) => {
              if (item.productCode === id) {
                return {
                  ...item,
                  orderQuantity: quantityChange,
                };
              }
              return item;
            });
            enqueueSnackbar("Item quantity updated ", {
              autoHideDuration: 3000,
              variant: "success",
            });
          } else if (actionType === "unit_change") {
            enqueueSnackbar("Item Unit Changed ", {
              autoHideDuration: 3000,
              variant: "success",
            });
          }
          localStorage.setItem("guest_cart", JSON.stringify(updatedCart));
          setItemQuantityChange((prev) => !prev);
        }
      } catch (error) {
        console.error("Error updating guest cart:", error);
        enqueueSnackbar("Please log in again to update items in the cart", {
          autoHideDuration: 3000,
          variant: "warning",
        });
      }
    }
  };

  const handleReturnItem = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "/api/secure_gate",
        {
          containerId: ["handleProductReturn"],
          customerID: userId,
          OrderId: orderId,
          productId: productId,
        },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            "Content-Type": "application/json",
          },
        }
      );

      if (response?.data?.[0]?.data) {
        setProductCancelOpen(false);
        setProductReturned(true);
        setThePopUpText("Product Retrun Requested Successfully");
        enqueueSnackbar(thePopUpText, {
          autoHideDuration: 3000,
          variant: "success",
          // anchorOrigin: { vertical: "bottom", horizontal: "center" },
        });
      }
    } catch (err) {
      enqueueSnackbar("Something went wrong", {
        autoHideDuration: 3000,
        variant: "error",
      });
    }
  };
  // manual typing changing quantity
  const debouncedProductItemsActions = useDebounce((id, newQty) => {
    productItemsActions(id, newQty, "manual_quantity_change");
  }, 800);

  const handleQuantityChange = (e, id) => {
    const newQty = Math.max(1, Number(e.target.value));
    setQuantity(newQty);
    debouncedProductItemsActions(id, newQty);
  };

  const handleIncrement = (id) => {
    productItemsActions(id, 1, "qty_incr");
    const newQty = quantity + 1;
    setQuantity(newQty);
  };

  const handleDecrement = (id) => {
    if (quantity > 1) {
      const newQty = quantity - 1;
      setQuantity(newQty);
      productItemsActions(id, 1, "qty_decr");
    }
  };
  // changing unit
  const changeInItemUnit = (e, id) => {
    const selectedQty = e.target.value;
    const filteredPrice = priceNqty?.find(
      (item) => item.STKPRICE_UNIT_DOCNO === selectedQty
    );
    const itemOfferPrice = filteredPrice?.STKPRICE_OFFER_PRICE;
    const itemPrice = filteredPrice?.STKPRICE_PRICE;
    const displayPrice = itemOfferPrice ? itemOfferPrice : itemPrice;
    console.log(itemOfferPrice, itemPrice);
    if (filteredPrice) {
      if (userId) {
        productItemsActions(
          id,
          quantity,
          "unit_change",
          selectedQty,
          displayPrice
        );
      } else {
        const guestCartArray = JSON.parse(
          localStorage.getItem("guest_cart") || "[]"
        );

        const updatedCart = guestCartArray?.map((item) => {
          if (item.productCode === id) {
            return {
              ...item,
              productUnit: selectedQty,
              STKPRICE_PRICE: displayPrice,
            };
          }
          return item;
        });
        // Save updated cart back to localStorage

        localStorage.setItem("guest_cart", JSON.stringify(updatedCart));
        setItemQuantityChange((prev) => !prev);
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
      p={isLargerThan480 ? 4 : 2}
      boxShadow="sm"
      align="flex-start"
    >
      {/* Image and Link to Product Details */}
      <Flex
        justifyContent="center"
        align="center"
        mb={4}
        width={!isLargerThan480 && "100%"}
      >
        <Link href={`/online/product-details/${productId}/${description}`}>
          <Image
            loading="lazy"
            src={imageUrl}
            alt={title}
            boxSize={isLargerThan480 ? "150px" : "150px"}
            objectFit="contain"
            borderRadius="md"
            cursor="pointer"
          />
        </Link>
      </Flex>

      {/* Product Information */}
      <Flex direction="column" flex="1" p={2}>
        <Text fontWeight="bold" fontSize={{ base: "16px", md: "18px" }} mb={1}>
          {title}
        </Text>
        <Text fontSize="sm" color="gray.600" mb={2}>
          {description}
        </Text>

        {/* Conditional Buttons for Order Management */}
        <Box mb={2}>
          {/* {splitTheUrl === "order-details" &&  ( */}
          {/* {orderId  && orderStatus == '10' &&(
            <Button
              onClick={() => {
                setProductCancelOpen(true);
                setThePopUpText("productToBeCancel");
              }}
              isDisabled={theItemCanceled}
              size="sm"
              variant="outline"
              colorScheme="yellow"
              mr={2}
            >
              {!theItemCanceled ? "Cancel Item" : "Canceled"}
            </Button>
          )} */}
          {splitTheUrl === "order-details" && orderStatus === 5 && (
            <Button
              onClick={() => {
                setProductCancelOpen(true);
                setThePopUpText("productReturn");
              }}
              size="sm"
              variant="outline"
              colorScheme="blue"
            >
              {productReturned ? "Return Requested" : "Return"}
            </Button>
          )}
        </Box>

        {/* Quantity and Subtotal Information */}
        <Flex
          alignItems="center"
          gap="2"
          width={isLargerThan480 && "25%"}
          justifyContent="space-between"
        >
          <IconButton
            icon={<AiOutlineMinusCircle />}
            onClick={() => handleDecrement(productId)}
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
            value={isLoggedIn ? quantity : guestQuantity}
            textAlign="center"
            onChange={(e) => handleQuantityChange(e, productId)}
            width="100%"
            min="1"
            borderRadius="md"
          />
          <IconButton
            icon={<AiOutlinePlusCircle />}
            onClick={() => handleIncrement(productId)}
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
        <Flex
          direction={isLargerThan480 ? "row" : "column"}
          justifyContent={isLargerThan480 ? "space-between" : "start"}
          alignItems={isLargerThan480 ? "center" : "start"}
        >
          <div
            style={{
              boxShadow:
                !isLargerThan480 && "rgba(0, 0, 0, 0.05) 0px 0px 0px 1px",
              padding: "5px",
              borderRadius: "3px",
              marginBottom: !isLargerThan480 && "10px",
              width: "100%",
              display: "flex",
              flexDirection: isLargerThan480 ? "row" : "column",
              gap: isLargerThan480 ? "10px" : "2px",
            }}
          >
            {/* <Text fontWeight="semibold" fontSize="sm">
              Quantity: {quantity}
            </Text> */}
            <div style={{ display: "flex", flexDirection: Column }}>
              {" "}
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Text
                  fontWeight="semibold"
                  fontSize="sm"
                  display="flex"
                  alignItems="center"
                  gap="1"
                >
                  Subtotal: AED:
                  {
                    // changeInUnitsLoader ? (
                    //   <LuLoaderCircle className="animate-spin text-black text-lg" />
                    // ) : (
                    (rate * quantity)?.toFixed(2)
                    // )
                  }
                </Text>
              </div>
            </div>
            <Select
              backgroundColor="#fff"
              border="2px solid #F1F5F9"
              borderRadius="lg"
              textAlign="start"
              fontWeight="500"
              width={isLargerThan480 ? "7rem" : "50%"}
              color="gray.800"
              variant="filled" //
              height={30}
              _hover={{ backgroundColor: "#fff" }}
              _focus={{
                borderColor: "blue.500",
                boxShadow: "0 0 0 1px blue.500",
              }}
              onChange={(e) => {
                changeInItemUnit(e, productId);
              }}
              value={productUnit}
            >
              {priceNqty?.map((item, i) => {
                return (
                  <option key={i} value={item.STKPRICE_UNIT_DOCNO}>
                    {item.STKPRICE_UNIT_DOCNO}
                  </option>
                );
              })}
            </Select>
          </div>

          {showRemoveButton && (
            <Button
              colorScheme="red"
              size={"sm"}
              width={!isLargerThan480 && "100%"}
              leftIcon={<MdDelete />}
              onClick={() => productItemsActions(productId, quantity, "remove")}
            >
              Remove Item
            </Button>
          )}
        </Flex>
      </Flex>

      {/* Confirm Dialogue */}
      <ConfirmDialogue
        cardItem={thePopUpText}
        extraText="This cannot be undone!"
        isOpen={productCancelOpen}
        onClose={() => setProductCancelOpen(false)}
        onConfirm={handleReturnItem}
        title="Cancel Item"
        body="Are you sure you want to cancel this item?"
        confirmText="Request cancellation"
        cancelText="No"
        handleReturnItem={handleReturnItem}
        theItemCanceled={theItemCanceled}
        setProductRetruned={setProductReturned}
      />
    </Flex>
  );
};

export default CartProductCard;
