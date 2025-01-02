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
import { useMediaQuery, Select } from "@chakra-ui/react";
import { useUserContext } from "@/contexts/UserContext";
import { useSnackbar } from "notistack";
import { useCartContext } from "@/contexts/CartContext";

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
  gap: 6px;
  align-items: center;
  margin: 10px;
  padding: 8px;
  width:7rem;
  color:#ffffff;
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

  const [productDetails, setProductDetails] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [productVarientImage, setProductVarientImage] = useState(null);

  const [submitData, setSubmitData] = useState({
    productCode: null,
    orderQuantity: 1,
    orderType: "PUT",
    productUnit:null
  });
  const [itemPrice, setItemPrice] = useState("");
  const [priceNqty, setPriceNqty] = useState([]);
  //
  const { isLoggedIn, userId } = useUserContext();
  const { slug } = useParams();
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const { updateCartCount } = useCartContext();

  const productId = slug?.[0];

  useEffect(() => {
    setSubmitData((prev) => {
      return { ...prev, productCode: productId };
    })
    if (isLoggedIn) {
      getProductDetails(productId, userId);
    }
  }, [isLoggedIn, productId]);
  // dummy varient image url

  

  const resetQuantity = () => {
    setSubmitData((prev) => {
      return {
        ...prev,
        orderQuantity: 1,
      };
    })
  }
  const varientImageArray = [
    {
      productId: "123",
      varientImages: [
        "https://skymat.cloud/FactsERP_ProductImages/TRITOSIL_GP.png",
        "https://skymat.cloud/FactsERP_ProductImages/TRITOSIL_GP.png",
      ],
    },
  ];
  // functions
  const getProductDetails = async (productId, userId) => {
    try {
      const response = await axios.post('/api/open_gate', {
        containerId: ["getProductDetails"],
        loginId: userId,
        productId: productId,
      });

      if (response) {
        const theData = response?.data?.[0]?.data?.productdetails;
        setProductDetails(theData?.Table);
        setRelatedProducts(theData?.Table1);
        setProductVarientImage(theData?.Table?.[0]?.DED_FILE_NAME);
        const parsedPrice = JSON.parse(theData?.Table?.[0]?.prc);
        setItemPrice(parsedPrice?.[0]?.STKPRICE_PRICE);
        setSubmitData((prev)=>{
          return {
           ...prev,
            productUnit: parsedPrice?.[0]?.STKPRICE_UNIT,
          };
        })
        setPriceNqty(parsedPrice ?? []);
      }
    } catch (err) {
      console.log(err);
    }
  };
  const handleAddToCartClick = async () => {
    if (isLoggedIn && userId) {
      try {
        const token = localStorage.getItem('token'); 

        const response = await axios.post(
          '/api/secure_gate',
          {
            containerId: ["handleOrders"],
            ...submitData,
            productRate: Number(itemPrice),
            customerID: userId,
          },
          {
            headers: {
              Authorization: token ? `Bearer ${token}` : '',
              "Content-Type": "application/json",
            },
          }
        );
        if (response?.data?.[0]?.data?.orders) {
          const theData = response?.data?.[0]?.data?.orders;
          updateCartCount(theData?.length);
          enqueueSnackbar("Item added to cart", {
            autoHideDuration: 3000,
            variant: "success",
            anchorOrigin: { vertical: "bottom", horizontal: "center" },
          });
        }
      } catch (err) {
        console.error("Error occurred while placing order: ", err);
      }
    } else {
      setTriedLogin(true);
      enqueueSnackbar("Please login to place order", {
        autoHideDuration: 3000,
        variant: "error",
      });
    }
  };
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
                       ? "border-4 "
                       : "border-[1px]"
                   }`}
            onClick={() => setProductVarientImage(variantImage)}
          >
            <img
           
              src={variantImage}
              alt={`variant-image-${imgIndex}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    ));
  };
  //
  return (
    <div >
      {isLargerThan768 && (
        <GoBackBtn onClick={() => router.back()}>
          <IoArrowBackSharp style={{ fontSize: "22px" }} />
          GO BACK
        </GoBackBtn>
      )}
      <div  className="flex md:flex-row flex-col p-3 md:p-6 gap-5 items-center" >
        <ProductDetailsImage productVarientImage={productVarientImage} />
        {!isLargerThan768 && <VarientImageComponent />}
        <div
        className="flex flex-col md:w-[60%] w-[100%] md:gap-4 gap-[20px] "
          // shadow={styles.shadows.primary}
          p={isLargerThan768 ? styles.paddings.medium : styles.paddings.small}
        >
          <div className="flex flex-col">
            <h2
              style={{
                ...styles.textStyles.productDetailsTitle,
                margin: 0,
                fontSize: "32px",
                color:"#ffffff"
              }}
            >
              {productDetails?.[0]?.STKMST_DESC ?? ""}
            </h2>
          </div>
          <div className="flex flex-col gap-[20px]">
            <p
              style={{
                ...styles.textStyles.paragraphStyles,
                textAlign: "justify",
                 color:"#ffffff"
              }}
            >
              {productDetails?.[0]?.STKMST_DESC ?? ""}
            </p>
          </div>
          <div className=" items-center gap-2 flex">
            <span
              style={{
                fontSize: isLargerThan768 ? "22px" : "18px",
                fontWeight: "600",
              }}
            >
              <PriceButton>
                PRICE : AED {Number(itemPrice)?.toFixed(2) ?? ""}
              </PriceButton>
            </span>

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
          _focus={{ borderColor: "blue.500", boxShadow: "0 0 0 1px blue.500" }}
          onChange={(e) => {
            resetQuantity()
            const selectedQty = e.target.value;
            setSubmitData((prev) => {
              return {
                ...prev,
                productUnit: selectedQty
              }
            })
       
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
          </div>
          <div
          className="items-start gap-2 flex md:flex-col"
           
          >
            <StyledButton
              onClick={handleAddToCartClick}
              background="#fff"
              style={{color:"#000"}}
              hoverColor="#fff"
              fs={isLargerThan768 ? "18px" : "14px"}
              width={isLargerThan768 ? "auto" : "100%"}
            >
              ADD TO CART
              <MdAddShoppingCart style={{ fontSize: "18px" }} />
            </StyledButton>
            {/* <StyledButton
              background="#525ea9"
              hoverColor="#4554ad"
              width={isLargerThan768 ? "auto" : "100%"}
              fs={isLargerThan768 ? "18px" : "14px"}
            >
              DOWNLOAD TDA
              <IoDocumentTextOutline style={{ fontSize: "18px" }} />
            </StyledButton> */}
          </div>
          {isLargerThan768 && <VarientImageComponent />}
        </div>
      </div>
      {/* Similar Products Section */}
      <div
      className="flex flex-col md:p-5 p-4 text-white">
        <h3 style={{...styles.textStyles.headingStyles ,color:"#ffffff"}} >Related Products</h3>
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
      </div>
    </div>
  );
};

export default page;
