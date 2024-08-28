import { useState, useRef, useEffect } from "react";
import {
  Box,
  Button,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  Text,
  useMediaQuery,
  FormControl,
  FormLabel,
  Input,
  Switch,
} from "@chakra-ui/react";
import { useUserContext } from "@/contexts/UserContext";
import { useSnackbar } from "notistack";
import axios from "axios";
import GeoMapAddress from '@/components/common/GeoMapAddress'

const AddressInputModal = ({
  setModalView,
  onCloseAddress,
  theSelectedAddress,
  setTheSeletedAddress,
  setListRefresh,
  customerAddressList
}) => {
  // constants
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

  const { userId } = useUserContext();
  const { enqueueSnackbar } = useSnackbar();

  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [formData, setFormData] = useState({
    ACCONDET_DOCTYPE: "",
    ACCONDET_DOCNO: "",
    ACCONDET_TYPE: "",
    ACCONDET_NAME: "",
    ACCONDET_MOBILE: "",
    ACCONDET_EMAIL: "",
    ACCONDET_ADDRESS: "",
    ACCONDET_COUNTRY: "",
    ACCONDET_STATE: "",
    ACCONDET_STREET: "",
    ACCONDET_ZIPCODE: "",
    ACCONDET_DEFAULT: 0,
    ACCONDET_UID:null
  });

  //handle function
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Handle Switch specifically
    if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked ? 1 : 0 });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  //   editview customer details
  const customerDetailsEditView = async () => {
    if (userId) {
      try {
        const response = await axios.post(
          feAPI_opensection,
          {
            containerId: ["ViewContactDetails"],
            acc_uid: theSelectedAddress,
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response?.data) {
          const customerAddress = response?.data[0]?.data?.contactDetails[0];
          if(theSelectedAddress){
            setFormData({
                ACCONDET_DOCTYPE: customerAddress?.ACCONDET_DOCTYPE,
                ACCONDET_DOCNO: customerAddress.ACCONDET_DOCNO,
                ACCONDET_TYPE: customerAddress.ACCONDET_TYPE,
                ACCONDET_NAME: customerAddress.ACCONDET_NAME,
                ACCONDET_MOBILE: customerAddress.ACCONDET_MOBILE,
                ACCONDET_EMAIL: customerAddress.ACCONDET_EMAIL,
                ACCONDET_ADDRESS: customerAddress.ACCONDET_ADDRESS,
                ACCONDET_COUNTRY: customerAddress.ACCONDET_COUNTRY,
                ACCONDET_STATE: customerAddress.ACCONDET_STATE,
                ACCONDET_STREET: customerAddress.ACCONDET_STREET,
                ACCONDET_ZIPCODE: customerAddress.ACCONDET_ZIPCODE,
                ACCONDET_DOCSRNO: customerAddress.ACCONDET_DOCSRNO,
                ACCONDET_DEFAULT: customerAddress.ACCONDET_DEFAULT,
                ACCONDET_UID:customerAddress.ACCONDET_UID
              });
          }
        }
      } catch (err) {
        enqueueSnackbar(`Something went wrong ${err}`, {
          autoHideDuration: 3000,
          variant: "error",
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
        });
      }
    } else {
      enqueueSnackbar("Please login again to remove item from cart ", {
        autoHideDuration: 3000,
        variant: "warning",
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
      });
    }
  };
  useEffect(() => {
    if (theSelectedAddress) {
      customerDetailsEditView();
    }
  }, [theSelectedAddress]);
  // save function
  const saveContactDetails = async () => {
    if (userId) {
      try {
        const response = await axios.post(
          feAPI_opensection,
          {
            containerId: ["SaveContactDetails"],
            userloginid: userId,
            data: formData ,
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response) {
          enqueueSnackbar("New Address Created", {
            autoHideDuration: 3000,
            variant: "success",
            anchorOrigin: { vertical: "bottom", horizontal: "right" },
          });
          setListRefresh((list) => !list);
          setModalView("list");
        }
      } catch (err) {
        enqueueSnackbar(`Something went wrong ${err}`, {
          autoHideDuration: 3000,
          variant: "error",
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
        });
      }
    } else {
      enqueueSnackbar("Please login again to remove item from cart ", {
        autoHideDuration: 3000,
        variant: "warning",
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
      });
    }
  };

  console.log(customerAddressList,"customerAddressList")
  return (
    <ModalContent>
      <ModalHeader
        style={{
          display: "flex",
          flexDirection:isLargerThan576? "row":"column",
          justifyContent: "space-between",
          alignItems:isLargerThan576? "center":"flex-start",
          gap:"1rem"
        }}
      >
        <Text>Add New Address </Text>
      
        <FormControl display="flex" alignItems="center" width="12rem">
          <FormLabel htmlFor="ACCONDET_DEFAULT" mb="0">
            Make It Default
          </FormLabel>
          <Switch
            id="ACCONDET_DEFAULT"
            name="ACCONDET_DEFAULT"
            onChange={handleChange}
            isChecked={customerAddressList?.length <= 1 || formData.ACCONDET_DEFAULT === 1}
            isDisabled={customerAddressList?.length <= 1}
          />
        </FormControl>
      </ModalHeader>

      <ModalBody
        style={{
          display: "flex",
          flexDirection: isLargerThan576 ? "row" : "column",
          gap: "10px",
        }}
      >
        <Box flex="1">
          {/* <FormControl id="ACCONDET_NAME" mb="4">
            <FormLabel>Name</FormLabel>
            <Input
              name="ACCONDET_NAME"
              value={formData.ACCONDET_NAME}
              onChange={handleChange}
              placeholder="Name"
            />
          </FormControl>

          <FormControl id="ACCONDET_MOBILE" mb="4">
            <FormLabel>Mobile</FormLabel>

            <Input
              name="ACCONDET_MOBILE"
              value={formData.ACCONDET_MOBILE}
              onChange={handleChange}
              placeholder="Mobile"
            />
          </FormControl>
          <FormControl id="ACCONDET_EMAIL" mb="4">
            <FormLabel>Email</FormLabel>
            <Input
              name="ACCONDET_EMAIL"
              value={formData.ACCONDET_EMAIL}
              onChange={handleChange}
              placeholder="Email"
            />
          </FormControl>

          <FormControl id="ACCONDET_ADDRESS" mb="4">
            <FormLabel>Address</FormLabel>
            <Input
              name="ACCONDET_ADDRESS"
              value={formData.ACCONDET_ADDRESS}
              onChange={handleChange}
              placeholder="Address"
            />
          </FormControl> */}
          <GeoMapAddress/>
        </Box>
        <Box flex="1">
          <FormControl id="ACCONDET_COUNTRY" mb="4">
            <FormLabel>Country</FormLabel>
            <Input
              name="ACCONDET_COUNTRY"
              value={formData.ACCONDET_COUNTRY}
              onChange={handleChange}
              placeholder="Country"
            />
          </FormControl>
          <FormControl id="ACCONDET_STATE" mb="4">
            <FormLabel>State</FormLabel>
            <Input
              name="ACCONDET_STATE"
              value={formData.ACCONDET_STATE}
              onChange={handleChange}
              placeholder="State"
            />
          </FormControl>
          <FormControl id="ACCONDET_STREET" mb="4">
            <FormLabel>Street</FormLabel>
            <Input
              name="ACCONDET_STREET"
              value={formData.ACCONDET_STREET}
              onChange={handleChange}
              placeholder="Street"
            />
          </FormControl>

          <FormControl id="ACCONDET_ZIPCODE" mb="4">
            <FormLabel>ZIP Code</FormLabel>
            <Input
              name="ACCONDET_ZIPCODE"
              value={formData.ACCONDET_ZIPCODE}
              onChange={handleChange}
              placeholder="ZIP Code"
            />
          </FormControl>
        </Box>
      </ModalBody>
      <ModalFooter>
        <Button colorScheme="blue" mr="3" onClick={saveContactDetails}>
          Save
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setModalView("list");
            setTheSeletedAddress(null);
          }}
        >
          Back
        </Button>
      </ModalFooter>
    </ModalContent>
  );
};

export default AddressInputModal;
