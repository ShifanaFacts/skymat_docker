"use client";
import React, { useEffect, useState, useRef } from "react";
import {
  Text,
  Divider,
  Button,
  useDisclosure,
  Image,
  Box,
} from "@chakra-ui/react";
import styled from "styled-components";
import { MdDelete } from "react-icons/md";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useUserContext } from "@/contexts/UserContext";
import { useCartContext } from "@/contexts/CartContext";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { RiArrowRightWideLine } from "react-icons/ri";
import { IoIosPerson } from "react-icons/io";
import { BiSolidLandmark } from "react-icons/bi";
import { IoIosCall } from "react-icons/io";

import DeliveryAddressModal from "./DeliveryAddressModal";
import { FaShop } from "react-icons/fa6";
import styles from "@/styles/styles";
// style
const CardWrapper = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  box-shadow: rgba(149, 157, 165, 0.2) 0px 4px 12px;
  padding: 8px;
  background-clip: padding-box;
  border-radius: 10px;
  border: 1px solid transparent;
  border-image: linear-gradient(
      90deg,
      rgba(56, 161, 219, 1) 27%,
      rgba(86, 61, 145, 0.964) 100%
    )
    1;
  background: #ffffff;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: scale(1.02);
    box-shadow: rgba(149, 157, 165, 0.3) 0px 8px 16px;
  }

  @media (max-width: 576px) {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }
`;

const DescriptionContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: row;
  justify-content: space-between;
  gap: 8px;
  flex: 1;
  padding: 0 8px;

  @media (max-width: 576px) {
    padding: 8px;
  }
`;

const AddressSection = styled.div`
  flex: 10;
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const IconWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const FlexRow = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const CheckoutAddressCard = () => {
  // constants
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

  // context
  const { userId, hasValidAddress, setHasValidAddress } = useUserContext();
  const {
    setDelryLocType,
    setTheAddressUID,
    delry_loc_type,
    the_addr_UID,
    setAddressValid,
  } = useCartContext();
  // hooks
  const { enqueueSnackbar } = useSnackbar();
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [defaultAddress, setDefaultAddress] = useState([]);
  const [pickupPointAddress, setPickupPointAddress] = useState([]);
  const [tempSelectedAddress, setTempSelectedAddress] = useState(null);
  const [theSelectedAddress, setTheSeletedAddress] = useState("");

  // modal open
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [modalView, setModalView] = useState("list");
  const btnRef = useRef(null);

  // state
  const [customerAddressList, setCustomerAddressList] = useState([]);
  const [listRefresh, setListRefresh] = useState(false);
  useEffect(() => {
    if (defaultAddress.ACCONDET_MOBILE && defaultAddress.ACCONDET_ADDRESS) {
      setAddressValid(true);
    } else {
      setAddressValid(false);
    }
  }, [defaultAddress]);

  // fetch customer address list
  const GetCustomerAddress = async () => {
    if (userId) {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.post(
          "/api/secure_gate",
          {
            containerId: ["GetContactDetailsList"],
            userloginid: userId,
          },
          {
            headers: {
              Authorization: token ? `Bearer ${token}` : "",
              "Content-Type": "application/json",
            },
          }
        );

        if (response?.data) {
          const customerList = response?.data[0]?.data?.contactDetails?.Table;
          const PickupPointList =
            response?.data[0]?.data?.contactDetails?.Table1;
          setPickupPointAddress(PickupPointList);
          setCustomerAddressList(customerList ?? []);
          const theDefault = customerList?.find(
            (addr) => addr?.ACCONDET_DEFAULT == 1
          );

          setDefaultAddress(theDefault ?? customerList?.[0]);
          setTempSelectedAddress(theDefault ?? null); // set temp address to default
          // Open modal if address or mobile is missing
          if (!theDefault?.ACCONDET_ADDRESS && !theDefault?.ACCONDET_MOBILE) {
            onOpen();
            setModalView("PARTY");
            setTheSeletedAddress(theDefault?.ACCONDET_UID);
          }
        }
      } catch (err) {
        enqueueSnackbar(`Something went wrong ${err}`, {
          autoHideDuration: 3000,
          variant: "error",
        });
      }
    } else {
      enqueueSnackbar("Please login again", {
        autoHideDuration: 3000,
        variant: "warning",
      });
    }
  };
  const handleCloseAddress = () => {
    if (defaultAddress?.ACCONDET_MOBILE && defaultAddress?.ACCONDET_ADDRESS) {
      onClose();
    } else {
      enqueueSnackbar("Complete shipping address.", {
        autoHideDuration: 3000,
        variant: "warning",
      });
    }
  };

  useEffect(() => {
    if (userId) {
      GetCustomerAddress();
    }
  }, [userId, listRefresh]);
  useEffect(() => {
    const delivry_location = defaultAddress?.ACCONDET_DOCTYPE?.includes("@")
      ? "PPM"
      : "PARTY";
    const addressUId = defaultAddress?.ACCONDET_UID;
    setTheAddressUID(addressUId ?? "");
    setDelryLocType(delivry_location ?? "");
    // isAddressSelected(defaultAddress ? true : false);
  }, [defaultAddress]);

  //
  return (
    <styles.styledElements.FlexContainer fldir="column">
      <h2 style={styles.textStyles.subHeadingStyles}>Shipping Address</h2>
      <CardWrapper>
        {the_addr_UID ? (
          <>
            <FlexRow>
              {/* <Text fontSize="sm" color="gray.600" fontWeight="600">
          {defaultAddress?.ACCONDET_DOCTYPE?.includes('@')? "PickUp Point": "Address"}
        </Text> */}
            </FlexRow>
            <Divider orientation="horizontal" />
            <DescriptionContainer>
              {/* <IconWrapper>
          {defaultAddress?.ACCONDET_DOCTYPE?.includes('@')? <FaShop/>: <HiOutlineLocationMarker fontSize="1.5em" />}
        </IconWrapper> */}
              <AddressSection>
                {/* <Divider orientation="horizontal" /> */}
                <div
                  style={{ display: "flex", gap: "10px", alignItems: "center" }}
                >
                  <IoIosPerson />
                  <Text fontSize="sm" fontWeight="500" color="black.600">
                    {defaultAddress?.ACCONDET_NAME}
                  </Text>
                </div>
                <div
                  style={{ display: "flex", gap: "10px", alignItems: "center" }}
                >
                  <BiSolidLandmark />
                  <Text fontSize="sm" fontWeight="500" color="gray.600">
                    {[
                      defaultAddress?.ACCONDET_ADDRESS?.includes("/")
                        ? defaultAddress.ACCONDET_ADDRESS.split("/")[0]
                        : defaultAddress?.ACCONDET_ADDRESS,
                      defaultAddress?.ACCONDET_COUNTRY,
                      defaultAddress?.ACCONDET_STATE,
                      defaultAddress?.ACCONDET_STREET,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </Text>
                </div>
                <div
                  style={{ display: "flex", gap: "10px", alignItems: "center" }}
                >
                  <IoIosCall />

                  <Text
                    fontWeight="500"
                    fontSize={isLargerThan576 ? "14px" : "16px"}
                    mb="2"
                  >
                    {defaultAddress?.ACCONDET_MOBILE ?? ""}
                  </Text>
                </div>
              </AddressSection>
              <IconWrapper>
                <RiArrowRightWideLine
                  cursor="pointer"
                  onClick={() => {
                    onOpen();
                    setModalView("list");
                  }}
                  ref={btnRef}
                />
              </IconWrapper>
            </DescriptionContainer>
            <Button
              onClick={() => {
                onOpen();
                setModalView("list");
                setTempSelectedAddress(defaultAddress);
              }}
              ref={btnRef}
            >
              Select Delivery Address
            </Button>
            {/* - */}
          </>
        ) : (
          <Box
            width="100%"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
            gap={2}
          >
            <Image
              src="/assets/images/shipping.png"
              alt=""
              // boxSize={{ base: "100%", md: "150px" }}
              boxSize={isLargerThan576 ? "120px" : "80px"}
              objectFit="contain"
              borderRadius="md"
              mr={{ base: 0, md: 4 }}
              mb={{ base: 4, md: 0 }}
            />
            <Button
              onClick={() => {
                onOpen();
                setModalView("PARTY");
              }}
              ref={btnRef}
              width="100%"
            >
              New Delivery Address
            </Button>
          </Box>
        )}
        {/* Address Modal */}
        <DeliveryAddressModal
          isOpenAddress={isOpen}
          onCloseAddress={handleCloseAddress}
          modalView={modalView}
          setModalView={setModalView}
          customerAddressList={customerAddressList}
          setListRefresh={setListRefresh}
          finalFocusRef={btnRef}
          scrollBehavior="inside"
          tempSelectedAddress={tempSelectedAddress}
          setTempSelectedAddress={setTempSelectedAddress}
          setDefaultAddress={setDefaultAddress}
          pickupPointAddress={pickupPointAddress}
          setTheSeletedAddress={setTheSeletedAddress}
          theSelectedAddress={theSelectedAddress}
        />
      </CardWrapper>
    </styles.styledElements.FlexContainer>
  );
};

export default CheckoutAddressCard;
