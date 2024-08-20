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
import { Tooltip } from '@chakra-ui/react'

const StyledButton = styled.button`
  color: #fff;
  font-size: 14px;
  border-radius: 5px;
  outline: none;
  border: none;
  padding: 10px 20px;
  transition: background-color 0.5s ease-in-out;
  background: rgb(8, 113, 184);
  background: linear-gradient(
    90deg,
    rgba(8, 113, 184, 0.9052871148459384) 40%,
    rgba(86, 61, 145, 0.9248949579831933) 61%
  );

  &:hover {
    background: rgb(86, 61, 145);
    background: linear-gradient(
      90deg,
      rgba(86, 61, 145, 1) 21%,
      rgba(8, 113, 184, 0.9052871148459384) 73%
    );
  }
`;

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const ProductCard = ({ product }) => {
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
                    updateCartCount(theData?.length ?? 0);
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
        <styles.styledElements.FlexContainer
            fldir="column"
            // p={styles.paddings.small}
            p="10px 20px"
            br={styles.radius.medium}
            borderRadius="md"
            overflow="hidden"
            shadow={styles.shadows.primary}
            transition="transform 0.2s ease-in-out"
            bgc="#fff"
            width="300px"
            height="480px"
        >
            <Image
                // src={product.image}
                src="/assets/images/product/product2.jpg"
                alt={product?.STKMST_DESC}
                borderRadius="md"
                objectFit="cover"
                w="full"
                h="230px"
                style={{ cursor: "pointer" }}
                onClick={() => router.push(`/online/product-details`)}
            />
            <styles.styledElements.FlexContainer
                fldir="column"
                gap="10px"
                jc="space-between"
                height="100%"
            >
                <Tooltip label={product?.STKMST_DESC}>
                    <h2
                        style={{
                            ...styles.textStyles.subheadingStyles,
                            fontWeight: "500",
                            maxHeight: "50px",
                            textOverflow: "ellipsis",
                        }}
                    >
                        {product?.STKMST_DESC}
                    </h2>
                </Tooltip>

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
                >
                    AED {product?.STKPRICE_PRICE}
                </styles.styledElements.FlexContainer>
                <Flex align="center" justify="space-between">
                    {/* <IoIosRemove style={{ color: "#000",cursor:"pointer" }} /> */}
                    <Input
                        type="number"
                        size="sm"
                        placeholder="Qty"
                        min="1"
                        defaultValue="1"
                        w="70px"
                        textAlign="center"
                        onChange={handleQuantityChange}
                    />
                    {/* <IoAddSharp style={{ color: "#000",cursor:"pointer" }} /> */}
                    {/* <StyledButton onClick={handleAddClick}>Add to Cart</StyledButton> */}
                    <GlassButton text="ADD TO CART" onClick={handleAddClick} />
                </Flex>
            </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>
    );
};

export default ProductCard;
