"use client";
import { useState, useRef, useEffect } from "react";
import {
  Box,
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  Text,
  Divider,
  useMediaQuery,
} from "@chakra-ui/react";
import styled from "styled-components";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useUserContext } from "@/contexts/UserContext";
import { useCartContext } from "@/contexts/CartContext";
import {
  HiOutlineLocationMarker,
  HiOutlinePencil,
  HiOutlineTrash,
} from "react-icons/hi";
import { RiArrowRightSLine } from "react-icons/ri";
import ConfirmDialogue from "@/components/common/ConfirmDialogue";
import CustomerAddressSelection from "./CustomerAddressSelection";
import PickupPointSelection from "./PickupPointSelection";
import { FaShop } from "react-icons/fa6";
// styled
const FlexRowFooter = styled.div`
  display: flex;
  flex-direction: ${(flxdir) => flxdir};
  gap: 2rem;
`;
const CrudText = styled(Text)`
  font-weight: 500;
  font-size: 0.8em;
  cursor: pointer;
`;
const StyledBox = styled.div`
  display: flex;
  flex-direction: column;
  border: 1px solid #ccc;
  border-radius: 0.375rem;
  padding: 0.5rem;
  background: ${(props) => (props.isSelected ? "#E2E8F0" : "gray.50")};
  margin-bottom: 0.5rem;
  gap: 0.5rem;
  cursor: pointer;
  border-color: ${(props) => (props.isSelected ? "#A0AEC0" : "#ccc")};

  &:hover {
    transform: scale(1.03);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: transform 0.2s ease-in-out;
  }

  // transform: ${(props) => (props.isSelected ? "scale(1.03)" : "none")};
`;

//
const DeliveryAddressModal = ({
  isOpenAddress,
  onCloseAddress,
  modalView,
  setModalView,
  customerAddressList,
  setListRefresh,
  scrollBehavior,
  finalFocusRef,
  setDefaultAddress,
  tempSelectedAddress,
  setTempSelectedAddress,
  pickupPointAddress,
  setTheSeletedAddress,
  theSelectedAddress,
}) => {
  // constants
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

  // context
  const { userId } = useUserContext();
  const { enqueueSnackbar } = useSnackbar();
  // context
  const { setAddressValid, addressValid } = useCartContext();
  // hooks
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");

  const [openDeleteDialogue, setOpenDeleteDialogue] = useState(false);
  // function
  const customerAddressDelete = async () => {
    if (userId) {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.post(
          "/api/secure_gate",
          {
            containerId: ["DeleteContactDetails"],
            acc_uid: theSelectedAddress,
            userloginid: userId,
          },
          {
            headers: {
              Authorization: token ? `Bearer ${token}` : "",
              "Content-Type": "application/json",
            },
          }
        );

        if (response) {
          enqueueSnackbar("Address Removed", {
            autoHideDuration: 3000,
            variant: "success",
            anchorOrigin: { vertical: "bottom", horizontal: "center" },
          });
          // If the removed address was the default or selected address

          if (theSelectedAddress == tempSelectedAddress?.ACCONDET_UID) {
            const updatedAddressList = customerAddressList?.filter(
              (addr) => addr.ACCONDET_UID !== tempSelectedAddress?.ACCONDET_UID
            );
            // Set a new default address if available
            const newDefaultAddress =
              updatedAddressList?.find((addr) => addr.ACCONDET_DEFAULT === 1) ||
              updatedAddressList[0] ||
              null;
            setDefaultAddress(newDefaultAddress);
            setTempSelectedAddress(newDefaultAddress);
          }

          setListRefresh((list) => !list);
          setOpenDeleteDialogue(false);
        }
      } catch (err) {
        enqueueSnackbar(`Something went wrong ${err}`, {
          autoHideDuration: 3000,
          variant: "error",
          // anchorOrigin: { vertical: "bottom", horizontal: "center" },
        });
      }
    } else {
      enqueueSnackbar("Please login again", {
        autoHideDuration: 3000,
        variant: "warning",
        // anchorOrigin: { vertical: "bottom", horizontal: "center" },
      });
    }
  };
  const handleCloseAddress = () => {
    if (defaultAddress?.ACCONDET_MOBILE && defaultAddress?.ACCONDET_ADDRESS) {
      onClose();
    } else {
      enqueueSnackbar("Provide complete delivery address.", {
        autoHideDuration: 3000,
        variant: "warning",
      });
    }
  };
  return (
    <>
      <Modal
        isOpen={isOpenAddress}
        onClose={onCloseAddress}
        size={
          isLargerThan1024
            ? "6xl"
            : isLargerThan768
            ? "3xl"
            : isLargerThan480
            ? "lg"
            : "sm"
        }
        scrollBehavior={scrollBehavior}
        finalFocusRef={finalFocusRef}
      >
        <ModalOverlay />
        {modalView == "list" && (
          <ModalContent>
            <ModalHeader
              style={{
                display: "flex",
                flexDirection: isLargerThan768 ? "row" : "column",
                justifyContent: "space-between",
                alignItems: isLargerThan768 ? "center" : "flex-start",
                gap: "1rem",
              }}
            >
              <Text>Select Delivery Address</Text>
            </ModalHeader>
            <ModalBody>
              {/* ------------------------------list -------------------------- */}
              {customerAddressList?.length > 0 &&
                customerAddressList?.map((item, index) => (
                  <StyledBox
                    key={index}
                    isSelected={
                      tempSelectedAddress?.ACCONDET_UID === item.ACCONDET_UID
                    }
                    // onClick={() => {
                    //   setTempSelectedAddress(item);
                    // }}
                  >
                    <Box
                      ml={2}
                      display="flex"
                      flexDirection="row"
                      justifyContent="space-between"
                    >
                      <Box
                        display="flex"
                        flexDirection="row"
                        justifyContent="flex-start"
                        gap={2}
                      >
                        {item.ACCONDET_DOCTYPE?.includes("@") ? (
                          <Text
                            fontWeight={700}
                            textDecoration="underline"
                            mb={1}
                          >
                            PickUp Point
                          </Text>
                        ) : (
                          <Text
                            fontWeight={700}
                            textDecoration="underline"
                            mb={1}
                          >
                            Address
                          </Text>
                        )}
                        {item.ACCONDET_DEFAULT == 1 && (
                          <Button size="xs" colorScheme="blue" mb={1}>
                            Default
                          </Button>
                        )}
                      </Box>
                      <Box display="flex" justifyContent="right" gap={5}>
                        <Box display="flex" alignItems="center">
                          {item.ACCONDET_DOCTYPE === "AR05" && (
                            <HiOutlinePencil
                              fontSize="1.2em"
                              cursor="pointer"
                              onClick={() => {
                                setModalView("PARTY");
                                setTheSeletedAddress(item.ACCONDET_UID);
                              }}
                              color="#57a8f2"
                            />
                          )}

                          {/* <CrudText color="#57a8f2">Edit</CrudText> */}
                        </Box>
                        {/* only show if there is more than one item, not show if on item is customer
                        address nd other is pickup point */}
                        {customerAddressList?.length > 1 &&
                        !(
                          customerAddressList.length === 2 &&
                          customerAddressList.some(
                            (item) => item.ACCONDET_DOCTYPE === "AR05"
                          ) &&
                          customerAddressList.some(
                            (item) => item.ACCONDET_DOCTYPE === "@AR05"
                          ) &&
                          item.ACCONDET_DOCTYPE === "AR05"
                        ) ? (
                          <Box display="flex" alignItems="center">
                            <HiOutlineTrash
                              fontSize="1.2em"
                              cursor="pointer"
                              onClick={() => {
                                setTheSeletedAddress(item.ACCONDET_UID);
                                setOpenDeleteDialogue(true);
                              }}
                              color="#fa4646"
                            />
                            {/* <CrudText color="#fa4646">Delete</CrudText> */}
                          </Box>
                        ) : null}
                      </Box>
                    </Box>
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Box display="flex" flexDirection="row" gap={2}>
                        {item?.ACCONDET_DOCTYPE?.includes("@") ? (
                          <FaShop />
                        ) : (
                          <HiOutlineLocationMarker fontSize="1.5em" />
                        )}
                        <Box display="flex" flexDirection="column">
                          <Box>
                            <Text fontWeight="bold">
                              {item?.ACCONDET_DOCTYPE?.includes("@")
                                ? item?.PPM_NAME
                                : item?.ACCONDET_NAME}
                            </Text>
                            <Text fontSize="sm" color="gray.600">
                              {item?.ACCONDET_DOCTYPE?.includes("@")
                                ? [
                                    item.PPM_ADDRESS?.includes("/")
                                      ? item.PPM_ADDRESS.split("/")[0]
                                      : item.PPM_ADDRESS,
                                    item.PPM_COUNTRY,
                                    item.PPM_STATE,
                                    item.PPM_STREET,
                                  ]
                                    .filter(Boolean)
                                    .join(", ")
                                : [
                                    item.ACCONDET_ADDRESS?.includes("/")
                                      ? item.ACCONDET_ADDRESS.split("/")[0]
                                      : item.ACCONDET_ADDRESS,
                                    item.ACCONDET_COUNTRY,
                                    item.ACCONDET_STATE,
                                    item.ACCONDET_STREET,
                                  ]
                                    .filter(Boolean)
                                    .join(", ")}
                            </Text>

                            <Text fontSize="sm" color="gray.600">
                              {item.ACCONDET_MOBILE ?? ""}
                            </Text>
                          </Box>
                        </Box>
                      </Box>
                      <RiArrowRightSLine
                        fontSize="3em"
                        onClick={() => {
                          setModalView("PARTY");
                          setTheSeletedAddress(item.ACCONDET_UID);
                        }}
                      />
                    </Box>
                  </StyledBox>
                ))}

              <Divider my={4} />
            </ModalBody>

            <ModalFooter
              display="flex"
              flexDirection={isLargerThan768 ? "row" : "column"}
              justifyContent={isLargerThan768 && "space-between"}
              gap="2rem"
            >
              <FlexRowFooter>
                <Button
                  colorScheme="blue"
                  variant="link"
                  mt={2}
                  onClick={() => {
                    setModalView("PARTY");
                    setTheSeletedAddress(null);
                  }}
                >
                  Add New Address
                </Button>
                {/* <Button
                  colorScheme="blue"
                  variant="link"
                  mt={2}
                  onClick={() => {
                    setModalView("PPM");
                    setTheSeletedAddress(null);
                  }}
                >
                  Choose the pickup point
                </Button> */}
              </FlexRowFooter>
              <FlexRowFooter>
                <Button
                  background="#ffffff"
                  border="2px solid #3182ce"
                  color="#3182ce"
                  onClick={() => {
                    onCloseAddress();
                  }}
                >
                  Cancel
                </Button>
                <Button
                  colorScheme="blue"
                  onClick={() => {
                    onCloseAddress();
                    setDefaultAddress(tempSelectedAddress);
                  }}
                >
                  Confirm
                </Button>
              </FlexRowFooter>
            </ModalFooter>
          </ModalContent>
        )}

        {modalView == "PARTY" && (
          <CustomerAddressSelection
            setModalView={setModalView}
            theSelectedAddress={theSelectedAddress}
            setTheSeletedAddress={setTheSeletedAddress}
            setListRefresh={setListRefresh}
            customerAddressList={customerAddressList}
            onCloseAddress={onCloseAddress}
          />
        )}
        {modalView == "PPM" && (
          <PickupPointSelection
            setModalView={setModalView}
            theSelectedAddress={theSelectedAddress}
            setTheSeletedAddress={setTheSeletedAddress}
            setListRefresh={setListRefresh}
            customerAddressList={customerAddressList}
            pickupPointAddress={pickupPointAddress}
          />
        )}
      </Modal>
      {/* confirm dialogue */}
      <ConfirmDialogue
        isOpen={openDeleteDialogue}
        onClose={() => setOpenDeleteDialogue(false)}
        onConfirm={customerAddressDelete}
        title="Delete Address"
        body="Are you sure you want to delete this address?"
        confirmText="Yes"
        cancelText="No"
      />
    </>
  );
};

export default DeliveryAddressModal;
