// components/AddressModal.js
import { useState } from 'react';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Box,
  FormControl,
  FormLabel
} from '@chakra-ui/react';

const AddressInputModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zip: '',
    country: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = () => {
    console.log('Address saved:', formData);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="5xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Add New Address</ModalHeader>
        <ModalBody style={{display:"flex", flexDirection:"row" ,gap:"10px" }} >
          <Box  flex="1">
            <FormControl id="name" mb="4">
              <FormLabel>Name</FormLabel>
              <Input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
              />
            </FormControl>
            <FormControl id="address-line-1" mb="4">
              <FormLabel>Address Line 1</FormLabel>
              <Input
                name="addressLine1"
                value={formData.addressLine1}
                onChange={handleChange}
                placeholder="Address Line 1"
              />
            </FormControl>
            <FormControl id="address-line-2" mb="4">
              <FormLabel>Address Line 2</FormLabel>
              <Input
                name="addressLine2"
                value={formData.addressLine2}
                onChange={handleChange}
                placeholder="Address Line 2"
              />
            </FormControl>
            <FormControl id="city" mb="4">
              <FormLabel>City</FormLabel>
              <Input
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
              />
            </FormControl>
            <FormControl id="state" mb="4">
              <FormLabel>State/Province</FormLabel>
              <Input
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="State/Province"
              />
            </FormControl>
            </Box>
            <Box  flex="1">
            <FormControl id="zip" mb="4">
              <FormLabel>ZIP/Postal Code</FormLabel>
              <Input
                name="zip"
                value={formData.zip}
                onChange={handleChange}
                placeholder="ZIP/Postal Code"
              />
            </FormControl>
            <FormControl id="country" mb="4">
              <FormLabel>Country</FormLabel>
              <Input
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="Country"
              />
            </FormControl>
          </Box>
        </ModalBody>
        <ModalFooter>
          <Button colorScheme="blue" mr="3" onClick={handleSave}>
            Save
          </Button>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default AddressInputModal;
