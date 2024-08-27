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
  useDisclosure,
  Text,
  Divider,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Flex,
  useMediaQuery,
  FormControl,
  FormLabel,
  Input,
} from "@chakra-ui/react";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useUserContext } from "@/contexts/UserContext";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { RiArrowRightSLine } from "react-icons/ri";
import AddressInputModal from "@/components/common/AddressInputModal";
//
const DeliveryAddressModal = ({
  isOpenAddress,
  onCloseAddress,
  modalView,
  setModalView,
  customerAddressList,
  setListRefresh,
}) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [theSelectedAddress, setTheSeletedAddress] = useState(null);

  return (
    <>
      <Modal
        isOpen={isOpenAddress}
        onClose={onCloseAddress}
        size={isLargerThan576 ? "5xl" : "sm"}
      >
        <ModalOverlay />
        {modalView == "list" ? (
          <ModalContent>
            <ModalHeader
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Text>Select Delivery Address</Text>
            </ModalHeader>
            <ModalBody>
              {/* ------------------------------list -------------------------- */}
              {customerAddressList?.length > 0 &&
                customerAddressList?.map((item, index) => (
                  <Box
                    key={index}
                    display="flex"
                    flexDirection="column"
                    border="1px solid #ccc"
                    borderRadius="md"
                    p={2}
                    bg="gray.50"
                    mb={2}
                  >
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                      cursor="pointer"
                      onClick={() => {
                        setModalView("customerContact");
                        setTheSeletedAddress(item.ACCONDET_UID);
                      }}
                    >
                      <Box display="flex" alignItems="center">
                        <HiOutlineLocationMarker fontSize="1.5em" />
                        <Box ml={2}>
                          {item.ACCONDET_DEFAULT == 1 && (
                            <Button size="xs" colorScheme="blue" mb={1}>
                              Default
                            </Button>
                          )}
                          <Text fontWeight="bold">{item.ACCONDET_NAME}</Text>
                          <Text fontSize="sm" color="gray.600">
                            {[
                              item.ACCONDET_ADDRESS,
                              item.ACCONDET_COUNTRY,
                              item.ACCONDET_STATE,
                              item.ACCONDET_STREET,
                            ]
                              ?.filter(Boolean)
                              ?.join(", ")}
                          </Text>

                          <Text fontSize="sm" color="gray.600">
                            {item.ACCONDET_MOBILE}
                          </Text>
                        </Box>
                      </Box>
                      <RiArrowRightSLine fontSize="1.5em" />
                    </Box>
                  </Box>
                ))}

              <Divider my={4} />
              <div
                style={{ display: "flex", flexDirection: "row", gap: "2rem" }}
              >
                <Button
                  colorScheme="blue"
                  variant="link"
                  mt={2}
                  onClick={() => {
                    setModalView("customerContact");
                  }}
                >
                  Add New Address
                </Button>
                <Button colorScheme="blue" variant="link" mt={2}>
                  Choose the pickup point
                </Button>
              </div>
            </ModalBody>

            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={onCloseAddress}>
                Cancel
              </Button>
              <Button colorScheme="blue">Confirm</Button>
            </ModalFooter>
          </ModalContent>
        ) : (
          <AddressInputModal
            setModalView={setModalView}
            onCloseAddress={onCloseAddress}
            theSelectedAddress={theSelectedAddress}
            setTheSeletedAddress={setTheSeletedAddress}
            setListRefresh={setListRefresh}
          />
        )}
      </Modal>
    </>
  );
};

export default DeliveryAddressModal;
