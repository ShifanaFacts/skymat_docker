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
import { useMediaQuery } from "@chakra-ui/react";
import { useUserContext } from "@/contexts/UserContext";
import { useSnackbar } from "notistack";
import { useRouter } from "next/navigation";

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

const SimilarProductCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: ${styles.paddings.medium};
  border: 1px solid ${styles.colors.gray[200]};
  border-radius: ${styles.radius.small};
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
  font-size: 22px;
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
  gap:6px;
  align-items: center;
  margin:10px;
  padding: 8px;
  ${'' /* border: 1px solid grey; */}
  outline: none;
  font-size:14px;
  border-radius:3px;
  font-weight:500;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px;
    background-color: none;
`;
// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const page = () => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    const [productDetails, setProductDetails] = useState([]);
    const [relatedProducts, setRelatedProducts] = useState([]);

    const { isLoggedIn, userId } = useUserContext();
    const { slug } = useParams();
    const router = useRouter();
    const { enqueueSnackbar } = useSnackbar();

    const productId = slug?.[0];

    useEffect(() => {
        if (isLoggedIn) {
            getProductDetails(productId, userId);
        }
    }, [isLoggedIn]);

    // functions
    const getProductDetails = async (productId, userId) => {
        try {
            const response = await axios.post(feAPI_opensection, {
                containerId: ["getProductDetails"],
                loginId: userId,
                productId: productId,
            });

            if (response?.data?.[0]?.data?.productdetails) {
               
                const theData = response?.data?.[0]?.data?.productdetails;
                console.log( theData,"productDetails");
                setProductDetails(theData?.Table);
                setRelatedProducts(theData?.Table1);
            }
        } catch (err) {
            console.log(err);
        }
    };
    console.log( productDetails,"productDetails");
    console.log( relatedProducts,"relatedProducts");
    const handleAddToCartClick = () => {
        if (isLoggedIn) {
            enqueueSnackbar("logged in ", {
                autoHideDuration: 3000,
                variant: "success",
                anchorOrigin: { vertical: "bottom", horizontal: "right" },
            });
        } else {
            enqueueSnackbar("please login", {
                autoHideDuration: 3000,
                variant: "error",
            });
        }
    };


    return (
        <>
            {isLargerThan576 && <GoBackBtn onClick={() => router.back()}><IoArrowBackSharp style={{ fontSize: "22px" }} />GO BACK</GoBackBtn>}
            <styles.styledElements.FlexContainer
                fldir={isLargerThan576 ? "row" : "column"}
                p={isLargerThan576 ? styles.paddings.large : styles.paddings.small}
                gap="20px"
            >
                <ProductDetailsImage />
                {!isLargerThan576 && (
                    <styles.styledElements.FlexContainer gap="10px">
                        <div
                            style={{
                                cursor: "pointer",
                                width: "100px",
                                height: "100px",
                                border: "1px solid black",
                                borderRadius: "3px",
                            }}
                        ></div>
                        <div
                            style={{
                                cursor: "pointer",
                                width: "100px",
                                height: "100px",
                                border: "1px solid black",
                                borderRadius: "3px",
                            }}
                        ></div>
                        <div
                            style={{
                                cursor: "pointer",
                                width: "100px",
                                height: "100px",
                                border: "1px solid black",
                                borderRadius: "3px",
                            }}
                        ></div>
                        <div
                            style={{
                                cursor: "pointer",
                                width: "100px",
                                height: "100px",
                                border: "1px solid black",
                                borderRadius: "3px",
                            }}
                        ></div>
                    </styles.styledElements.FlexContainer>
                )}
                <styles.styledElements.FlexContainer
                    fldir="column"
                    width={isLargerThan576 ? "60%" : "100%"}
                    gap={isLargerThan576 ? "40px" : "20px"}
                    // shadow={styles.shadows.primary}
                    p={isLargerThan576 ? styles.paddings.medium : styles.paddings.small}
                >
                    <styles.styledElements.FlexContainer fldir="column">
                        <h2
                            style={{
                                ...styles.textStyles.productDetailsTitle,
                                margin: 0,
                                fontSize: "32px",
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
                            }}
                        >
                            {productDetails?.[0]?.STKMST_DESC ?? ""}
                        </p>
                    </styles.styledElements.FlexContainer>
                    <styles.styledElements.FlexContainer ai="center" gap="10px">
                        <span
                            style={{
                                fontSize: isLargerThan576 ? "22px" : "18px",
                                fontWeight: "600",
                            }}
                        >
                            <PriceButton>
                                PRICE : AED {productDetails?.[0]?.STKPRICE_PRICE ?? ""}
                            </PriceButton>
                        </span>
                    </styles.styledElements.FlexContainer>
                    <styles.styledElements.FlexContainer
                        ai="center"
                        gap="10px"
                        fldir={!isLargerThan576 && "column"}
                    >
                        <StyledButton
                            onClick={handleAddToCartClick}
                            background="#38a1db"
                            hoverColor="#2b91ca"
                            fs={isLargerThan576 ? "18px" : "14px"}
                            width={isLargerThan576 ? "auto" : "100%"}
                        >
                            ADD TO CART
                            <MdAddShoppingCart style={{ fontSize: "18px" }} />
                        </StyledButton>
                        <StyledButton
                            background="#525ea9"
                            hoverColor="#4554ad"
                            width={isLargerThan576 ? "auto" : "100%"}
                            fs={isLargerThan576 ? "18px" : "14px"}
                        >
                            DOWNLOAD TDA
                            <IoDocumentTextOutline style={{ fontSize: "18px" }} />
                        </StyledButton>
                    </styles.styledElements.FlexContainer>
                    {isLargerThan576 && (
                        <styles.styledElements.FlexContainer gap="10px">
                            <div
                                style={{
                                    cursor: "pointer",
                                    width: "100px",
                                    height: "100px",
                                    border: "1px solid black",
                                    borderRadius: "3px",
                                }}
                            ></div>
                            <div
                                style={{
                                    cursor: "pointer",
                                    width: "100px",
                                    height: "100px",
                                    border: "1px solid black",
                                    borderRadius: "3px",
                                }}
                            ></div>
                            <div
                                style={{
                                    cursor: "pointer",
                                    width: "100px",
                                    height: "100px",
                                    border: "1px solid black",
                                    borderRadius: "3px",
                                }}
                            ></div>
                            <div
                                style={{
                                    cursor: "pointer",
                                    width: "100px",
                                    height: "100px",
                                    border: "1px solid black",
                                    borderRadius: "3px",
                                }}
                            ></div>
                        </styles.styledElements.FlexContainer>
                    )}
                </styles.styledElements.FlexContainer>
            </styles.styledElements.FlexContainer>
            {/* Similar Products Section */}
            <styles.styledElements.FlexContainer
                fldir="column"
                p={isLargerThan576 ? styles.paddings.xlarge : styles.paddings.medium}
            >
                <h3 style={styles.textStyles.headingStyles}>Related Products</h3>
                <StyledContainer>
          {relatedProducts && relatedProducts?.map((item, index) => {
            return (
              <ProductCard
                key={index}
                imageUrl={item.imageUrl}
                title={item.STK_GRP2_DESC}
                description={item.STKMST_DESC}
                price={item.STKPRICE_PRICE}
              />
            );
          })}
        </StyledContainer>
            </styles.styledElements.FlexContainer>
        </>
    );
};

export default page;
