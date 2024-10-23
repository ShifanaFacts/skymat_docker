"use client";
import React, { useEffect, useState } from "react";
import { Flex, Image, Text, Button, Input, Box } from "@chakra-ui/react";
import styled from "styled-components";
import styles from "@/styles/styles";
import { MdDelete } from "react-icons/md";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import { usePathname } from "next/navigation";
import Link from "next/link";
import ConfirmDialogue from "@/components/common/ConfirmDialogue";
//

// constants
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
  const [productReturned, setProductRetruned] = useState(false);
  const [thePopUpText, setThePopUpText] = useState("");

  const pathname = usePathname();
  const splitTheUrl = pathname?.split("/")[2];
  // context
  const { enqueueSnackbar } = useSnackbar();
  const { updateCartCount } = useCartContext();
  const { userId } = useUserContext();

  // functions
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
    <div className="flex flex-col sm:flex-row  w-full sm:gap-4 bg-white rounded-md">
      {!isLargerThan480 && (
        <div className="flex justify-end">
          {splitTheUrl === "order-details" && orderStatus < 2 && (
            <Box display="flex" justifyContent="flex-end">
              <Button
                onClick={() => {
                  setProductCancelOpen(true);
                  setThePopUpText("productToBeCancel");
                }}
                isDisabled={theItemCanceled}
              >
                {!theItemCanceled ? "Cancel Item" : "Canceled"}
              </Button>
            </Box>
          )}
          {splitTheUrl === "order-details" && orderStatus === 5 && (
            <Box display="flex" justifyContent="flex-end">
              <Button
                onClick={() => {
                  setProductCancelOpen(true);
                  setThePopUpText("productReturn");
                }}
              >
                {productReturned ? "Return Requested" : "Return"}
              </Button>
            </Box>
          )}
        </div>
      )}
      <div
        className=" flex justify-center sm:w-fit w-[100%] p-5 sm:p-1 "
        jc={!isLargerThan480 && "center"}
        width={isLargerThan480 ? "fit-content" : "100%"}
      >
        <Link href={`/online/product-details/${productId}/${description}`}>
          <Image
            src={imageUrl}
            alt={title}
            // boxSize={{ base: "100%", md: "150px" }}
            boxSize={isLargerThan480 ? "100px" : "200px"}
            objectFit="cover"
            borderRadius="md"
            mr={{ base: 0, md: 4 }}
            mb={{ base: 4, md: 0 }}
            cursor="pointer"
            className="sm:box-size-10px"
          />
        </Link>
      </div>
      <div className="w-full ">
        {isLargerThan480 && (
          <>
            {splitTheUrl === "order-details" && orderStatus < 2 && (
              <Box display="flex" justifyContent="flex-end">
                <Button
                  onClick={() => {
                    setProductCancelOpen(true);
                    setThePopUpText("productToBeCancel");
                  }}
                  isDisabled={theItemCanceled}
                >
                  {!theItemCanceled ? "Cancel Item" : "Canceled"}
                </Button>
              </Box>
            )}
            {splitTheUrl === "order-details" && orderStatus === 5 && (
              <Box display="flex" justifyContent="flex-end">
                <Button
                  onClick={() => {
                    setProductCancelOpen(true);
                    setThePopUpText("productReturn");
                  }}
                >
                  {productReturned ? "Return Requested" : "Return"}
                </Button>
              </Box>
            )}
          </>
        )}

        <Text
          fontWeight="bold"
          fontSize={isLargerThan480 ? "18px" : "16px"}
          mb="2"
        >
          {title}
        </Text>
        <Text fontSize="sm" color="gray.600">
          {description}
        </Text>
        <div className="PriceSection flex flex-row w-full px-5 ">
          <Input
            type="number"
            min="1"
            disabled
            value={quantity}
            onChange={handleQuantityChange}
            size="sm"
            width="60px"
            textAlign="center"
            borderRadius="md"
            borderColor="gray.300"
            mr="4"
          />
          <div className="flex flex-row justify-between  w-full items-center">
          <Text fontWeight="bold" fontSize="sm">
            Subtotal: AED {rate * quantity}
          </Text>
          {showRemoveButton && (
            <Button
              colorScheme="red"
              size="sm"
              leftIcon={<MdDelete />}
              mt={{ base: "2", md: "0" }}
              onClick={(e) => {
                handleRemoveItem(productId);
              }}
            >
              Remove Item
            </Button>
          )}
          </div>
        </div>
      </div>
      {/* confirm dialogue */}
      <ConfirmDialogue
        cardItem={thePopUpText}
        extraText="This cannot be undone"
        isOpen={productCancelOpen}
        onClose={() => setProductCancelOpen(false)}
        onConfirm={() => setProductCancelOpen()}
        title="Cancel Item"
        body="Are you sure you want to cancel these Items?"
        confirmText="Cancel Items"
        cancelText="No"
        setTheItemsCanceled={setTheItemsCanceled}
        theItemCanceled={theItemCanceled}
        setProductRetruned={setProductRetruned}
      />
    </div>
  );
};

export default CartProductCard;
