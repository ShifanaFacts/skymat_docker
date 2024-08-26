'use client'
import {useState} from 'react'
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
  Flex 
} from "@chakra-ui/react";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { RiArrowRightSLine } from "react-icons/ri";
import { FaAngleDown } from "react-icons/fa";
import AddressInputModal from '@/components/common/AddressInputModal'
// 
const DeliveryAddressModal = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [theDeliverySpot,setheDeliverySpot] = useState("Dubai");
  const [newAddressPopup,setNewAddressPopup] = useState(false);
  // address array
  const DeliveryAddress = [
    {
      Id: 0,
      Name: "shifana",
      Address:
        " uyers, Acces to Dubai Mall Main Entrance - Downtown Dubai- Dubai - Dubai, Dubai, United Arab Emirates",
      Mobile: "+971-54-2524023",
      Default:true,
    },
    {
      Id: 0,
      Name: "shifana",
      Address:
        " uyers, Acces to Dubai Mall Main Entrance - Downtown Dubai- Dubai - Dubai, Dubai, United Arab Emirates",
      Mobile: "+971-54-2524023",
    },
  ];
  //
  const DeliveryStates = [
    { label: "Dubai" },
    { label: "Abu Dhabi" },
    { label: "UMQ" },
  ];

  return (
    <>
      <Button onClick={onOpen}>Select Delivery Address</Button>

      <Modal isOpen={isOpen} onClose={onClose} size="5xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Text>Select Delivery Address</Text>
            <Menu>
              <MenuButton as={Button} rightIcon={<FaAngleDown  />} variant="outline" >
                <Flex alignItems="center" gap="2">
                  <Text fontSize="sm">Ship to</Text>
                  <Text  >{theDeliverySpot}</Text>
                </Flex>
              </MenuButton>
              <MenuList>
                {DeliveryStates?.length>0 && DeliveryStates.map((country, index) => (
                  <MenuItem key={index} value={country.label} onClick={() => setheDeliverySpot(country.label)}>
                      <Text fontSize="14px">{country.label}</Text>
                  </MenuItem>
                ))}
              </MenuList>
            </Menu>
          </ModalHeader>
          <ModalBody>
            {/* ------------------------------list -------------------------- */}
            {DeliveryAddress?.length>0 && DeliveryAddress?.map((item, index) => (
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
                >
                  <Box display="flex" alignItems="center">
                    <HiOutlineLocationMarker fontSize="1.5em" />
                    <Box ml={2}>
                        {item.Default && <Button size="xs" colorScheme="blue" mb={1}>Default</Button>}
                      <Text fontWeight="bold">{item.Name}</Text>
                      <Text fontSize="sm" color="gray.600">
                        {item.Address}
                      </Text>
                      <Text fontSize="sm" color="gray.600">
                        {item.Mobile}
                      </Text>
                    </Box>
                  </Box>
                  <RiArrowRightSLine fontSize="1.5em" />
                </Box>
              </Box>
            ))}

            <Divider my={4} />
            <div style={{ display: "flex", flexDirection: "row", gap: "2rem" }}>
              <Button colorScheme="blue" variant="link" mt={2} onClick={()=>setNewAddressPopup(true)}>
                Add New Address
              </Button>
              <Button colorScheme="blue" variant="link" mt={2}>
                Choose the pickup point
              </Button>
            </div>
          </ModalBody>

          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Cancel
            </Button>
            <Button colorScheme="blue">Confirm</Button>
          </ModalFooter>
        </ModalContent>
        {/* ------------------------------add popupmodal------------------- */}
        <AddressInputModal isOpen={newAddressPopup} onClose={()=>setNewAddressPopup(false)}/>
      </Modal>
    </>
  );
};

export default DeliveryAddressModal;
