"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, useParams } from "next/navigation";
import Head from "next/head";
import axios from "axios";
import { IoArrowBackSharp } from "react-icons/io5";
import { AiOutlineMinusCircle, AiOutlinePlusCircle } from "react-icons/ai";
import { MdAddShoppingCart } from "react-icons/md";
import { FaTags } from "react-icons/fa";
import {
  Select,
  Input,
  IconButton,
  Badge,
  Text,
  useMediaQuery,
  useToast,
} from "@chakra-ui/react";
import { useUserContext } from "@/contexts/UserContext";
import { useCartContext } from "@/contexts/CartContext";
import { useSnackbar } from "notistack";
import ProductDetailsImage from "@/components/common/ProductDetailsImage";
import ProductCard from "@/components/common/ProductCard";

// Constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const ProductDetails = () => {
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");
  const [buttonText, setButtonText] = useState("Add To Cart");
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
  const [isLoading, setLoading] = useState(false);
  const [itemPrice, setItemPrice] = useState("");
  const [itemOldPrice, setItemOldPrice] = useState("");
  const [priceNqty, setPriceNqty] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [offerPercentage, setOfferPercentage] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("");
  const [savedAmount, setSavedAmount] = useState("");
  const [productAvailableQty, setProductAvailableQty] = useState(0);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [isZooming, setIsZooming] = useState(false);
  const imageRef = useRef(null);
  console.log(productAvailableQty, "productAvailableQty");
  const { isLoggedIn, userId } = useUserContext();
  const { slug } = useParams();
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const { updateCartCount, updateRequestCount } = useCartContext();

  const productId = slug?.[0];
  const toast = useToast();
  useEffect(() => {
    setSubmitData((prev) => ({ ...prev, productCode: productId }));
    getProductDetails(productId, userId);
  }, [isLoggedIn, productId]);

  const resetQuantity = () => {
    setQuantity(1);
    setSubmitData((prev) => ({ ...prev, orderQuantity: 1 }));
  };

  const varientImageArray = [
    {
      productId: "123",
      varientImages: ["", ""],
    },
  ];

  const getProductDetails = async (productId, userId) => {
    setLoading(true);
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
        setProductOnRequest(theData?.Table?.[0]?.ProductOnRequest === 1);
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

        setSubmitData((prev) => ({
          ...prev,
          productUnit: ParsedJson?.STKPRICE_UNIT_DOCNO,
        }));
        setPriceNqty(parsedPrice ?? []);
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
      toast({
        title: "",
        description: "Failed to load product details",
        status: "error",
        duration: 4000,
        isClosable: true,
        position: "top-right",
        containerStyle: {
          marginTop: `${window.scrollY + 50}px`,
        },
      });
    }
  };

  const handleAddToCartClick = async () => {
    if (!isLoggedIn) {
      if (quantity < 1) {
        toast({
          title: "",
          description: "Please enter a valid quantity!",
          status: "error",
          duration: 4000,
          isClosable: true,
          position: "top-right",
          containerStyle: {
            marginTop: `${window.scrollY + 50}px`,
          },
        });
        return;
      }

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
          productOnRequest,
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
      toast({
        title: "",
        description: productOnRequest
          ? "Item added to Request"
          : "Item added to Cart",
        status: "success",
        duration: 4000,
        isClosable: true,
        position: "top-right",
        containerStyle: {
          marginTop: `${window.scrollY + 50}px`,
        },
      });
      return;
    }

    const token = localStorage.getItem("token");
    if (quantity < 1) {
      toast({
        title: "",
        description: "Please enter a valid quantity!",
        status: "error",
        duration: 4000,
        isClosable: true,
        position: "top-right",
        containerStyle: {
          marginTop: `${window.scrollY + 50}px`,
        },
      });
      return;
    }

    if (!token || token === "Admin") {
      toast({
        title: "",
        description: "Please login to add items to cart",
        status: "error",
        duration: 4000,
        isClosable: true,
        position: "top-right",
        containerStyle: {
          marginTop: `${window.scrollY + 50}px`,
        },
      });
      return;
    }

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
            Authorization: `Bearer ${token}`,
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

        const itemCountErrorMessage = response?.data?.[0]?.data?.orders?.Table3;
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

      toast({
        title: "",
        description: "Failed to add item to cart",
        status: "error",
        duration: 4000,
        isClosable: true,
        position: "top-right",
        containerStyle: {
          marginTop: `${window.scrollY + 50}px`,
        },
      });
    }
  };

  const handleQuantityChange = (e) => {
    const raw = e.target.value;
    const selectedQuantity = Math.round(Number(raw));
    let value = selectedQuantity;

    if (value >= productAvailableQty && !productOnRequest) {
      value = Math.round(Number(productAvailableQty));
    }

    setQuantity(value);
    setSubmitData((prev) => ({
      ...prev,
      orderQuantity: value,
    }));
  };

  const handleIncrement = () => {
    if (quantity >= productAvailableQty && !productOnRequest) {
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
    }
    setQuantity((prev) => prev + 1);
    setSubmitData((prev) => ({
      ...prev,
      orderQuantity: prev.orderQuantity + 1,
    }));
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
      setSubmitData((prev) => ({
        ...prev,
        orderQuantity: prev.orderQuantity - 1,
      }));
    }
  };

  const VarientImageComponent = () => {
    return varientImageArray?.map((item, groupIndex) => (
      <motion.div
        key={groupIndex}
        className="flex flex-row gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {item?.varientImages?.map((variantImage, imgIndex) => (
          <motion.div
            key={imgIndex}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setProductVarientImage(variantImage)}
            className={`h-16 w-16 md:h-24 md:w-24 border-2 ${
              productVarientImage === variantImage
                ? "border-blue-500"
                : "border-gray-300"
            } rounded-lg overflow-hidden cursor-pointer shadow-md transition-all duration-200`}
          >
            <img
              src={variantImage || "/assets/icons/no-image.png"}
              alt="Variant image"
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </motion.div>
    ));
  };

  const handleMouseMove = (e) => {
    if (!imageRef.current) return;
    const { left, top, width, height } =
      imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPosition({ x, y });
    setIsZooming(true);
  };

  const handleMouseLeave = () => {
    setIsZooming(false);
  };

  const pageTitle = productDetails?.[0]?.STKMST_DESC
    ? `Product ${productDetails?.[0]?.STKMST_DESC}`
    : "Product Details";
  const pageDescription = productDetails?.[0]?.STKMST_DETAILS
    ? `Details about ${productDetails?.[0]?.STKMST_DESC}.`
    : "Explore detailed information about this product.";

  return (
    <div className="md:px-8  px-4 md:mt-3  min-h-screen">
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={typeof window !== "undefined" ? window.location.href : ""}
        />
        <meta property="og:image" content="/path/to/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content="/path/to/twitter-image.jpg" />
      </Head>

      {isLargerThan768 && (
        <motion.button
          onClick={() => router.back()}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full border-2 border-transparent 
           shadow-[0_4px_20px_rgba(99,102,241,0.3)] transition-all duration-300 "
        >
          <IoArrowBackSharp className="text-xl" />
          <span className="text-sm md:text-base font-semibold tracking-wide">
            Back
          </span>
        </motion.button>
      )}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col lg:flex-row gap-6 lg:gap-10 py-8"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full lg:w-6/12 flex flex-col gap-4"
        >
          <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] rounded-xl  overflow-hidden">
            {isLoading ? (
              <div className="w-full h-full bg-gray-200 animate-pulse rounded-xl" />
            ) : (
              <>
                <img
                  src={productVarientImage || "/assets/icons/no-image.png"}
                  alt={productDetails?.[0]?.STKMST_DESC}
                  className="w-full h-full object-contain"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  ref={imageRef}
                />

                <AnimatePresence>
                  {isZooming && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.2 }}
                      className="absolute w-[150px] h-[150px] md:w-[200px] md:h-[200px] rounded-lg border-2 border-gray-300 shadow-xl bg-white overflow-hidden"
                      style={{
                        top: "8px",
                        right: "8px",
                        backgroundImage: `url(${
                          productVarientImage || "/assets/icons/no-image.png"
                        })`,
                        backgroundSize: "300%",
                        backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                        backgroundRepeat: "no-repeat",
                        zIndex: 10,
                      }}
                    />
                  )}
                </AnimatePresence>
              </>
            )}
          </div>

          {/* {!isLargerThan768 && <VarientImageComponent />} */}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full  flex flex-col gap-5 p-6 bg-white rounded-xl"
        >
          {isLoading ? (
            <>
              <div
                className={`h-8 w-3/4 bg-gray-200 animate-pulse rounded ${
                  isLargerThan480 ? "h-10" : "h-8"
                }`}
              />
              <div
                className={`h-4 w-full bg-gray-200 animate-pulse rounded mt-4 ${
                  isLargerThan480 ? "h-5" : "h-4"
                }`}
              />
              <div
                className={`h-4 w-5/6 bg-gray-200 animate-pulse rounded mt-2 ${
                  isLargerThan480 ? "h-5" : "h-4"
                }`}
              />
            </>
          ) : (
            <>
              <h2
                className={`font-bold text-gray-800 ${
                  isLargerThan480 ? "text-3xl" : "text-2xl"
                }`}
              >
                {productDetails?.[0]?.STKMST_DESC ?? "Product Name"}
              </h2>
              <p
                className={`text-gray-600 leading-relaxed ${
                  isLargerThan480 ? "text-base" : "text-sm"
                }`}
              >
                {productDetails?.[0]?.STKMST_DETAILS ??
                  "Product details not available."}
              </p>
            </>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-3"
          >
            {isLoading ? (
              <div className="flex gap-4 md:flex-row flex-col">
                <div className="flex items-center gap-3">
                  <div
                    className={`h-6 w-20 bg-gray-200 animate-pulse rounded ${
                      isLargerThan768 ? "h-8" : "h-6"
                    }`}
                  />
                  <div
                    className={`h-6 w-20 bg-gray-200 animate-pulse rounded ${
                      isLargerThan768 ? "h-8" : "h-6"
                    }`}
                  />
                </div>
                <div className="w-full md:w-1/6">
                  <div className="h-10 w-full bg-gray-200 animate-pulse rounded-lg" />
                </div>
              </div>
            ) : (
              <div className="flex  gap-4 md:flex-row flex-col">
                <div
                  className={`flex items-center gap-3 font-semibold  ${
                    isLargerThan768 ? "text-2xl" : "text-xl"
                  }`}
                >
                  <span
                    className={
                      offerPercentage ? "text-red-600" : "text-gray-800"
                    }
                  >
                    AED {Number(itemPrice)?.toFixed(2) ?? "0.00"}
                  </span>
                  {offerPercentage && (
                    <Text
                      className="text-gray-500 line-through opacity-75"
                      fontSize={isLargerThan480 ? "md" : "sm"}
                    >
                      AED {Number(itemOldPrice)?.toFixed(2) ?? "0.00"}
                    </Text>
                  )}
                </div>
                <div className="w-full md:w-1/6 md:flex-row flex-col ">
                  <Select
                    className=" bg-white border-2 border-gray-200 rounded-lg text-gray-800 font-medium focus:ring-2 focus:ring-blue-500"
                    size={isLargerThan480 ? "md" : "sm"}
                    onChange={(e) => {
                      const selectedQty = e.target.value;
                      setSelectedUnit(selectedQty);
                      resetQuantity();
                      setSubmitData((prev) => ({
                        ...prev,
                        productUnit: selectedQty,
                      }));
                      const filteredPrice = priceNqty?.find(
                        (item) => item.STKPRICE_UNIT_DOCNO === selectedQty
                      );
                      if (filteredPrice) {
                        setItemPrice(filteredPrice.STKPRICE_PRICE);
                        setItemOldPrice(filteredPrice.STKPRICE_OLD_PRICE);
                        setProductAvailableQty(
                          filteredPrice?.AvailableQty ?? 0
                        );
                        setOfferPercentage(
                          filteredPrice.STKPRICE_DISCOUNT_PERCENT
                        );
                        setSavedAmount(filteredPrice.STKPRICE_SAVED_AMOUNT);
                      }
                    }}
                    value={selectedUnit}
                  >
                    {[
                      ...new Map(
                        priceNqty.map((item) => [
                          item.STKPRICE_UNIT_DOCNO,
                          item,
                        ])
                      ).values(),
                    ].map((item, i) => (
                      <option key={i} value={item.STKPRICE_UNIT_DOCNO}>
                        {item.STKPRICE_UNIT_DOCNO}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>
            )}
            {!productOnRequest &&
              (isLoading ? (
                <div className="h-4 w-32 bg-gray-200 animate-pulse rounded" />
              ) : (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
                  className="text-sm font-semibold  bg-clip-text "
                >
                  🧮 Available Quantity: {productAvailableQty ?? "N/A"}
                </motion.p>
              ))}

            <AnimatePresence>
              {isLoading ? (
                <div className="flex flex-wrap gap-2">
                  <div className="h-10 w-24 bg-gray-200 animate-pulse rounded-lg" />
                  <div className="h-10 w-32 bg-gray-200 animate-pulse rounded-lg" />
                </div>
              ) : (
                offerPercentage && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        type: "spring",
                        stiffness: 150,
                        damping: 20,
                        duration: 0.4,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      y: 10,
                      transition: { duration: 0.2 },
                    }}
                    className="flex flex-wrap gap-2 "
                  >
                    <motion.div
                      className="relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg transition-shadow duration-300"
                      whileHover={{
                        scale: 1.05,
                        transition: { duration: 0.2 },
                      }}
                    >
                      {offerPercentage}% OFF
                    </motion.div>
                    <motion.div
                      className="relative bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 shadow-md hover:shadow-lg transition-shadow duration-300"
                      whileHover={{
                        scale: 1.05,
                        transition: { duration: 0.2 },
                      }}
                    >
                      <FaTags className="text-sm" />
                      Save AED {Number(savedAmount)?.toFixed(2) ?? "0.00"}
                    </motion.div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </motion.div>
          {isLoading ? (
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex items-center gap-3 w-full md:w-1/2 justify-between">
                <div className="h-10 w-10 bg-gray-200 animate-pulse rounded-full" />
                <div className="h-10 w-20 bg-gray-200 animate-pulse rounded-lg" />
                <div className="h-10 w-10 bg-gray-200 animate-pulse rounded-full" />
              </div>
              <div className="h-12 w-full md:w-1/2 bg-gray-200 animate-pulse rounded-lg" />
            </div>
          ) : (
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex items-center gap-3 w-full md:w-1/2 justify-between">
                <IconButton
                  icon={<AiOutlineMinusCircle size={20} />}
                  onClick={handleDecrement}
                  aria-label="Decrease quantity"
                  size="md"
                  className="bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 hover:text-gray-800 active:bg-gray-400 shadow-sm"
                />
                <Input
                  type="number"
                  size="md"
                  value={quantity}
                  onChange={handleQuantityChange}
                  className="text-center rounded-lg border-gray-200 focus:ring-2 focus:ring-blue-500"
                  min="1"
                  max={productOnRequest ? undefined : productAvailableQty}
                />
                <IconButton
                  icon={<AiOutlinePlusCircle size={20} />}
                  onClick={handleIncrement}
                  aria-label="Increase quantity"
                  size="md"
                  className="bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 hover:text-gray-800 active:bg-gray-400 shadow-sm"
                />
              </div>

              <div className="flex items-center gap-4 w-full md:w-1/2 flex-col md:flex-row">
                {productOnRequest ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAddToCartClick}
                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm md:text-base shadow-md"
                  >
                    Request to Order
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAddToCartClick}
                    className={`w-full ${
                      buttonText?.toLowerCase() === "add to cart"
                        ? "bg-sky-500 hover:bg-sky-600"
                        : "bg-green-600 hover:bg-green-700"
                    } text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 text-sm md:text-base shadow-md transition-colors`}
                  >
                    {buttonText}
                    <MdAddShoppingCart size={20} />
                  </motion.button>
                )}
              </div>
            </div>
          )}
          {/* {isLargerThan768 && <VarientImageComponent />} */}
        </motion.div>
      </motion.div>

      {/* {relatedProducts?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="py-10 md:py-14"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
            Related Products
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <ProductCard
                  imageUrl={item.imageUrl}
                  title={item.STK_GRP1_DESC}
                  description={item.STKMST_DESC}
                  price={item.STKPRICE_PRICE}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )} */}
    </div>
  );
};

export default ProductDetails;
