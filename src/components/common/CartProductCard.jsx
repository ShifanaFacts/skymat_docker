"use client";
import React, { useState } from "react";
import { Flex, Image, Text, Button, Input, Box } from "@chakra-ui/react";
import { MdDelete } from "react-icons/md";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import { usePathname } from "next/navigation";
import Link from "next/link";
import ConfirmDialogue from "@/components/common/ConfirmDialogue";

const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const CartProductCard = ({
  productId,
  imageUrl,
  title,
  description,
  rate,
  orderQty,
  refreshPage,
  showRemoveButton = true,
  orderStatus,
}) => {
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");
  const [quantity, setQuantity] = useState(orderQty);
  const [productCancelOpen, setProductCancelOpen] = useState(false);
  const [theItemCanceled, setTheItemsCanceled] = useState(false);
  const [productReturned, setProductReturned] = useState(false);
  const [thePopUpText, setThePopUpText] = useState("");

  const pathname = usePathname();
  const splitTheUrl = pathname?.split("/")[2];
  const { enqueueSnackbar } = useSnackbar();
  const { updateCartCount } = useCartContext();
  const { userId } = useUserContext();

  const handleQuantityChange = (e) => {
    setQuantity(Number(e.target.value));
  };

  const handleRemoveItem = async (id) => {
    if (userId) {
      try {
        const response = await axios.post(
          feAPI_opensection,
          {
            containerId: ["handleOrders"],
            customerID: userId,
            productCode: id,
            orderQuantity: orderQty,
            productRate: rate,
            orderType: "cancel",
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response?.data[0]?.data?.orders) {
          const theData = response?.data[0]?.data?.orders;
          updateCartCount(theData?.length);
          refreshPage();
          enqueueSnackbar("Item removed from cart ", {
            autoHideDuration: 3000,
            variant: "success",
            anchorOrigin: { vertical: "bottom", horizontal: "right" },
          });
        }
      } catch (err) {
        enqueueSnackbar("Something went wrong ", {
          autoHideDuration: 3000,
          variant: "error",
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
        });
      }
    } else {
      enqueueSnackbar("Please login again to remove item from cart ", {
        autoHideDuration: 3000,
        variant: "warning",
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
      });
    }
  };

  return (
    <Flex
      direction={isLargerThan480 ? "row" : "column"}
      w="full"
      gap={2}
      bg="white"
      rounded="md"
      p={3}
      boxShadow="sm"
      align="center" // Align center to ensure vertical alignment
    >
      {/* Conditional Buttons */}
      <Box display="flex" justifyContent="flex-end" width="full" mb={2}>
        {splitTheUrl === "order-details" && orderStatus < 2 && (
          <Button
            onClick={() => {
              setProductCancelOpen(true);
              setThePopUpText("productToBeCancel");
            }}
            isDisabled={theItemCanceled}
            size="sm"
            variant="outline"
            mr={2} // Margin for spacing
          >
            {!theItemCanceled ? "Cancel Item" : "Canceled"}
          </Button>
        )}
        {splitTheUrl === "order-details" && orderStatus === 5 && (
          <Button
            onClick={() => {
              setProductCancelOpen(true);
              setThePopUpText("productReturn");
            }}
            size="sm"
            variant="outline"
          >
            {productReturned ? "Return Requested" : "Return"}
          </Button>
        )}
      </Box>

      <Flex
        justifyContent="center"
        w={isLargerThan480 ? "auto" : "100%"}
        mb={2}
      >
        <Link href={`/online/product-details/${productId}/${description}`}>
          <Image
            src={imageUrl}
            alt={title}
            boxSize={isLargerThan480 ? "100px" : "150px"}
            objectFit="cover"
            borderRadius="md"
            cursor="pointer"
          />
        </Link>
      </Flex>

      <Flex direction="column" w="full">
        <Text fontWeight="bold" fontSize={{ base: "14px", md: "16px" }} mb={1}>
          {title}
        </Text>
        <Text fontSize="xs" color="gray.600" mb={1}> {/* Margin for spacing */}
          {description}
        </Text>
        <Flex direction={isLargerThan480 ? "row" : "column"} alignItems="center" justifyContent="space-between" mt={2}>
          {/* <Input
            type="number"
            min="1"
            disabled
            value={quantity}
            onChange={handleQuantityChange}
            size="sm"
            width={isLargerThan480 ? "50px" : "100%"}
            textAlign="center"
            borderRadius="md"
            borderColor="gray.300"
            mr={2}
          /> */}
          <Text fontWeight="bold" fontSize="sm">
            Quantity:  {quantity}
          </Text>
          <Text fontWeight="bold" fontSize="sm">
            Subtotal: AED {rate * quantity}
          </Text>
          {showRemoveButton && (
            <Button
              colorScheme="red"
              size="sm"
              width={isLargerThan480 && '100%'}
              leftIcon={<MdDelete />}
              onClick={() => handleRemoveItem(productId)}
              ml={isLargerThan480 && 2} // Margin for spacing
            >
              Remove Item
            </Button>
          )}
        </Flex>
      </Flex>

      {/* Confirm Dialogue */}
      <ConfirmDialogue
        cardItem={thePopUpText}
        extraText="This cannot be undone"
        isOpen={productCancelOpen}
        onClose={() => setProductCancelOpen(false)}
        onConfirm={() => setProductCancelOpen(false)}
        title="Cancel Item"
        body="Are you sure you want to cancel these Items?"
        confirmText="Cancel Items"
        cancelText="No"
        setTheItemsCanceled={setTheItemsCanceled}
        theItemCanceled={theItemCanceled}
        setProductRetruned={setProductReturned}
      />
    </Flex>
  );
};

export default CartProductCard;
