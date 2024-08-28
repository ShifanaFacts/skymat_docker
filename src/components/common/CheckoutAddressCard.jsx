"use client";
import React, { useEffect, useState } from "react";
import { Text, Divider ,Button,useDisclosure} from "@chakra-ui/react";
import styled from "styled-components";
import styles from "@/styles/styles";
import { MdDelete } from "react-icons/md";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useCartContext } from "@/contexts/CartContext";
import { useUserContext } from "@/contexts/UserContext";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { RiArrowRightWideLine } from "react-icons/ri";
import DeliveryAddressModal from "@/components/common/DeliveryAddressModal";
// style
const CardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  box-shadow: rgba(149, 157, 165, 0.2) 0px 4px 12px;
  padding: 8px;
  border-radius: 10px;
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
// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const CheckoutAddressCard = ({
  productId,
  imageUrl,
  title,
  description,
  rate,
  orderQty,
  refreshPage,
  showRemoveButton = true,
}) => {

    // constants
    const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
    const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [quantity, setQuantity] = useState(orderQty);
  const [modalView,setModalView] = useState("list");
  const [defaultAddress,setDefaultAddress] = useState({});
  const { isOpen, onOpen, onClose } = useDisclosure();



  // context
  const { enqueueSnackbar } = useSnackbar();
  const { userId } = useUserContext();
  // state
  const [customerAddressList, setCustomerAddressList] = useState([]);
  const [listRefresh, setListRefresh] = useState(false);
  // address array

  const GetCustomerAddress = async () => {
    if (userId) {
      try {
        const response = await axios.post(
          feAPI_opensection,
          {
            containerId: ["GetContactDetailsList"],
            userloginid: userId,
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response?.data) {
          const customerList = response?.data[0]?.data?.contactDetails;
          setCustomerAddressList(customerList);
          const theDefault=customerList?.find((addr,index)=>addr?.ACCONDET_DEFAULT==1)
          console.log(theDefault,"theDefault")
          setDefaultAddress(theDefault)
          
        }
      } catch (err) {
        enqueueSnackbar(`Something went wrong ${err}`, {
          autoHideDuration: 3000,
          variant: "error",
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
        });
      }
    } else {
      enqueueSnackbar("Please login again  ", {
        autoHideDuration: 3000,
        variant: "warning",
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
      });
    }
  };
  // rendering
  useEffect(() => {
      GetCustomerAddress();
  }, [listRefresh]);
console.log(defaultAddress,"defaultAddress")
  return (
    <CardWrapper>
      <FlexRow>
        <Text fontSize="sm" color="gray.600" fontWeight="600">
          Address
        </Text>
    
        <Button fontSize="sm" fontWeight="400"  background="#f1f4fd" padding="2px 3px" borderRadius="5px" cursor="pointer" color="#3866df" variant="link" mt={2}>
        Switch To Pickup Point
              </Button>
      </FlexRow>
      <Divider orientation="horizontal" />
      <DescriptionContainer>
        <IconWrapper>
          <HiOutlineLocationMarker fontSize="1.5em" />
        </IconWrapper>
        <AddressSection>
          <Text fontSize="sm" fontWeight="600" color="black.600">
            Deliver to
          </Text>
          <Divider orientation="horizontal" />
          <Text fontSize="sm" fontWeight="600" color="black.600">
            {defaultAddress.ACCONDET_NAME}
          </Text>
          <Text fontSize="sm" color="gray.600">
            {[]}
            uyers, Acces to Dubai Mall Main Entrance - Downtown Dubai - Dubai -
            Dubai, Dubai, United Arab Emirates
          </Text>
          <Text
            fontWeight="600"
            fontSize={isLargerThan576 ? "14px" : "16px"}
            mb="2"
          >
            +971 76523878234
          </Text>
         
        </AddressSection>

        <IconWrapper>
          <RiArrowRightWideLine cursor="pointer" />
        </IconWrapper>
      
      </DescriptionContainer>
      <Button onClick={()=>{onOpen();setModalView("list")}} >Select Delivery Address</Button>
      {/* ------------------------ */}
      <DeliveryAddressModal 
      isOpenAddress={isOpen}
       onCloseAddress={onClose}
        modalView={modalView}
         setModalView={setModalView} 
         customerAddressList={customerAddressList}
         setListRefresh={setListRefresh}
         />
    </CardWrapper>
  );
};

export default CheckoutAddressCard;
