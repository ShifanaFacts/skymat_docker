"use client";
import React from "react";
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
  InputLeftAddon,
  InputGroup,
} from "@chakra-ui/react";
import styled from "styled-components";
import { useUserContext } from "@/contexts/UserContext";
import { useSnackbar } from "notistack";
import axios from "axios";
import GeoMapAddress from "@/components/common/GeoMap/GeoMapAddress";
import { useCartContext } from "@/contexts/CartContext";
// styles
const AddressInput = styled.div`
  display: flex;
  flex-direction: row;
  gap: 5px;
  justify-content: center;
  align-items: center;
`;
const AddrSelect = styled.select`
  flex: 1;
  padding: 8px;
  font-size: 1em;
  border: 1px solid #ccc;
  border-radius: 4px;
  background: white;
  cursor: pointer;
  outline: none;

  &:focus {
    border-color: #007bff;
  }
`;

const LabelText = styled(Text)`
  font-size: 1em;
  font-weight: 600;
  flex: ${(props) => (props.isLargerThan768 ? "0.2" : "0.3")};
`;
const WarningText = styled(Text)`
  font-size: ${(props) => props.fs || "1em"};
  font-weight: ${(props) => props.fw || 600};
  color: #e60000;
`;
const AddrInput = styled(Input)`
  flex: 1;
`;
const FlexCol = styled.div`
  display: flex;
  flex: 1.1;
  flex-direction: column;
`;

function CustomerAddressSelection({
  setModalView,
  onCloseAddress,
  theSelectedAddress,
  setTheSeletedAddress,
  setListRefresh,
  customerAddressList,
}) {
  // constants
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

  const modalBodyRef = useRef(null); // body scroll
  const { userId, hasValidAddress, setHasValidAddress } = useUserContext();
  const { addressValid } = useCartContext();
  const { enqueueSnackbar } = useSnackbar();
  const [address, setAddress] = useState([]);
  const [warning, setWarning] = useState("");
  const [emailWarining, setEmailWarning] = useState("");
  const [mobileWarning, setMobileWarning] = useState("");
  const [missingFieldWarning, setMissingFieldWarning] = useState("");
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");
  const [formData, setFormData] = useState({
    ACCONDET_DOCTYPE: "",
    ACCONDET_DOCNO: "",
    ACCONDET_TYPE: "",
    ACCONDET_NAME: "",
    ACCONDET_MOBILE: "",
    ACCONDET_EMAIL: "",
    ACCONDET_ADDRESS: "",
    ACCONDET_COUNTRY: "United Arab Emirates",
    ACCONDET_STATE: "",
    ACCONDET_STREET: "",
    ACCONDET_ZIPCODE: "",
    ACCONDET_DEFAULT: "",
    ACCONDET_UID: null,
    ACCONDET_GEO_LAT: "",
    ACCONDET_GEO_LONG: "",
  });
  console.log(addressValid, "addressValid");
  // email validation
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  // Function to validate mobile number
  const validateMobileNumber = (number) => {
    const mobileRegex = /^\d{9}$/;
    return mobileRegex.test(number);
  };
  // Handle function
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked ? 1 : 0 });
    } else {
      if (name === "ACCONDET_EMAIL" && !validateEmail(value)) {
        setEmailWarning("Please enter a valid email address.");
      } else if (name === "ACCONDET_MOBILE" && !validateMobileNumber(value)) {
        setMobileWarning("Please enter a valid mobile number.");
      } else {
        setEmailWarning("");
        setMobileWarning("");
      }
      setFormData({ ...formData, [name]: value });
    }
  };

  //   editview customer details
  const customerDetailsEditView = async () => {
    if (userId) {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.post(
          "/api/secure_gate",
          {
            containerId: ["ViewContactDetails"],
            acc_uid: theSelectedAddress,
          },
          {
            headers: {
              Authorization: token ? `Bearer ${token}` : "",
              "Content-Type": "application/json",
            },
          }
        );

        if (response?.data) {
          const customerAddress = response?.data[0]?.data?.contactDetails[0];
          if (theSelectedAddress) {
            setFormData({
              ACCONDET_DOCTYPE: customerAddress?.ACCONDET_DOCTYPE,
              ACCONDET_DOCNO: customerAddress.ACCONDET_DOCNO,
              ACCONDET_TYPE: customerAddress.ACCONDET_TYPE,
              ACCONDET_NAME: customerAddress.ACCONDET_NAME,
              ACCONDET_MOBILE: customerAddress.ACCONDET_MOBILE
                ? customerAddress.ACCONDET_MOBILE.replace(/^\+971/, "")
                : "",
              ACCONDET_EMAIL: customerAddress.ACCONDET_EMAIL,
              ACCONDET_ADDRESS: customerAddress?.ACCONDET_ADDRESS?.includes("/")
                ? customerAddress.ACCONDET_ADDRESS.split("/")[0]
                : customerAddress.ACCONDET_ADDRESS,
              ACCONDET_COUNTRY: customerAddress.ACCONDET_COUNTRY,
              ACCONDET_STATE: customerAddress.ACCONDET_STATE,
              ACCONDET_STREET: customerAddress.ACCONDET_STREET,
              ACCONDET_ZIPCODE: customerAddress.ACCONDET_ZIPCODE,
              ACCONDET_DOCSRNO: customerAddress.ACCONDET_DOCSRNO,
              ACCONDET_DEFAULT: customerAddress.ACCONDET_DEFAULT,
              ACCONDET_UID: customerAddress.ACCONDET_UID,
              ACCONDET_GEO_LAT: customerAddress.ACCONDET_GEO_LAT,
              ACCONDET_GEO_LONG: customerAddress.ACCONDET_GEO_LONG,
            });
          }
        }
      } catch (err) {
        enqueueSnackbar(`Something went wrong.......... ${err}`, {
          autoHideDuration: 3000,
          variant: "error",
          // anchorOrigin: { vertical: "bottom", horizontal: "center" },
        });
      }
    } else {
      enqueueSnackbar("Please login again ", {
        autoHideDuration: 3000,
        variant: "warning",
        // anchorOrigin: { vertical: "bottom", horizontal: "center" },
      });
    }
  };
  useEffect(() => {
    if (theSelectedAddress) {
      customerDetailsEditView();
    }
  }, [theSelectedAddress]);
  // checking all the fields and filled
  const miisingFieldCheck = () => {
    const missingFields = [];

    if (!formData.ACCONDET_NAME) missingFields.push("Name");
    if (!formData.ACCONDET_MOBILE) missingFields.push("Mobile");
    if (!formData.ACCONDET_EMAIL) missingFields.push("Email");
    if (!formData.ACCONDET_ADDRESS) missingFields.push("Address");
    if (!formData.ACCONDET_COUNTRY) missingFields.push("Country");
    if (!formData.ACCONDET_STATE) missingFields.push("State");
    if (!formData.ACCONDET_STREET) missingFields.push("Street");
    if (!formData.ACCONDET_ZIPCODE) missingFields.push("ZIP Code");

    if (missingFields?.length > 0) {
      setMissingFieldWarning(
        `Please fill out the following fields: ${missingFields.join(", ")}`
      );
      return true;
    }
    return false;
  };
  // save function
  const saveContactDetails = async () => {
    if (userId) {
      if (miisingFieldCheck()) return;
      try {
        const token = localStorage.getItem("token");

        const isDefault =
          customerAddressList?.length === 0 ||
          (customerAddressList?.length <= 1 && theSelectedAddress);
        const response = await axios.post(
          "/api/secure_gate",
          {
            containerId: ["SaveContactDetails"],
            userloginid: userId,
            data: {
              ...formData,
              ACCONDET_MOBILE: formData.ACCONDET_MOBILE
                ? `+971${formData.ACCONDET_MOBILE}`
                : "",
              ACCONDET_ADDRESS:
                formData.ACCONDET_ADDRESS +
                "/" +
                formData.ACCONDET_COUNTRY +
                " " +
                formData.ACCONDET_STATE +
                " " +
                formData.ACCONDET_STREET +
                " " +
                formData.ACCONDET_ZIPCODE,
              ACCONDET_DEFAULT: isDefault ? 1 : formData.ACCONDET_DEFAULT ?? 0,
            },
          },
          {
            headers: {
              Authorization: token ? `Bearer ${token}` : "",
              "Content-Type": "application/json",
            },
          }
        );

        if (response) {
          setHasValidAddress(true);
          enqueueSnackbar("New Address Created", {
            autoHideDuration: 3000,
            variant: "success",
            // anchorOrigin: { vertical: "bottom", horizontal: "center" },
          });
          setListRefresh((list) => !list);
          setModalView("list");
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

  //address parse
  useEffect(() => {
    const addressDestructure = (adrAddress) => {
      const updatedFormData = { ...formData };
      if (!adrAddress || adrAddress.length === 0) {
        setFormData({
          ACCONDET_ADDRESS: "",
          ACCONDET_COUNTRY: "",
          ACCONDET_STATE: "",
          ACCONDET_STREET: "",
          ACCONDET_ZIPCODE: "",
        });
        return;
      } else {
        adrAddress?.address_components?.forEach((addr) => {
          const types = addr?.types || "";
          const longName = addr.long_name;
          // assiging  result values from location selction
          if (types?.includes("street_number")) {
            updatedFormData.ACCONDET_ADDRESS =
              longName + adrAddress?.name ??
              adrAddress?.formatted_address + " ";
          } else if (types.includes("neighborhood")) {
            updatedFormData.ACCONDET_STREET += " " + longName;
          } else {
            updatedFormData.ACCONDET_ADDRESS =
              adrAddress?.name ?? adrAddress?.formatted_address;
          }

          if (types?.includes("route")) {
            updatedFormData.ACCONDET_STREET = longName;
          }
          if (types?.includes("sublocality_level_1")) {
            updatedFormData.ACCONDET_STREET = longName + " ";
          }

          if (types?.includes("locality")) {
            updatedFormData.ACCONDET_STATE = longName;
          }
          if (types?.includes("administrative_area_level_1")) {
            updatedFormData.ACCONDET_STATE = longName;
          }

          if (types?.includes("country")) {
            updatedFormData.ACCONDET_COUNTRY = longName;
          }

          // Extracting latitude and longitude
          updatedFormData.ACCONDET_GEO_LAT =
            adrAddress?.geometry?.location?.lat();
          updatedFormData.ACCONDET_GEO_LONG =
            adrAddress?.geometry?.location?.lng();
        });
      }

      setFormData(updatedFormData);
    };

    addressDestructure(address);
  }, [address]);

  // page scroll after selection of address

  useEffect(() => {
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTo({
        top: modalBodyRef.current.scrollHeight - 10,
        behavior: "smooth",
      });
    }
  }, []);
  return (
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
        <Text>Add New Address </Text>
        {/* {warning && <WarningText>{warning}</WarningText>} */}
        {missingFieldWarning && (
          <WarningText
            style={{
              fontSize: "15px",
            }}
          >
            {missingFieldWarning}
          </WarningText>
        )}
        {!addressValid && !missingFieldWarning && (
          <WarningText
            style={{
              fontSize: "15px",
            }}
          >
            *Complete the shipping address details
          </WarningText>
        )}

        <FormControl display="flex" alignItems="center" width="12rem">
          <FormLabel htmlFor="ACCONDET_DEFAULT" mb="0">
            Make It Default
          </FormLabel>
          <Switch
            id="ACCONDET_DEFAULT"
            name="ACCONDET_DEFAULT"
            onChange={handleChange}
            isChecked={
              (customerAddressList?.length <= 1 && theSelectedAddress) ||
              formData.ACCONDET_DEFAULT === 1
            }
            isDisabled={
              customerAddressList?.length === 0 ||
              (customerAddressList?.length <= 1 && theSelectedAddress)
            }
          />
        </FormControl>
      </ModalHeader>

      <ModalBody
        style={{
          display: "flex",
          flexDirection: isLargerThan768 ? "row" : "column",
          gap: "10px",
        }}
        ref={modalBodyRef}
      >
        {/* <Box flex="1">
          <GeoMapAddress
            setAddress={setAddress}
            address={address}
            setWarning={setWarning}
          />
        </Box> */}
        <Box
          flex="1"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            padding: "10px 0px",
          }}
        >
          {/* {warning && isLargerThan768 && <WarningText>{warning}</WarningText>}
          {missingFieldWarning && isLargerThan768 && (
            <WarningText>{missingFieldWarning}</WarningText>
          )} */}
          <AddressInput>
            <LabelText isLargerThan768={isLargerThan768}>Name</LabelText>
            <AddrInput
              name="ACCONDET_NAME"
              value={formData.ACCONDET_NAME}
              onChange={handleChange}
              placeholder="Name"
            />
          </AddressInput>
          <AddressInput>
            <LabelText isLargerThan768={isLargerThan768}>Mobile</LabelText>
            <FlexCol>
              <InputGroup>
                <InputLeftAddon children="+971" />
                <Input
                  name="ACCONDET_MOBILE"
                  value={formData.ACCONDET_MOBILE}
                  onChange={handleChange}
                  placeholder="Mobile"
                />
              </InputGroup>
              <WarningText fs="0.7em" fw="500">
                {mobileWarning}
              </WarningText>
            </FlexCol>
          </AddressInput>
          <AddressInput>
            <LabelText isLargerThan768={isLargerThan768}>Email</LabelText>
            <FlexCol>
              <Input
                name="ACCONDET_EMAIL"
                value={formData.ACCONDET_EMAIL}
                onChange={handleChange}
                placeholder="Email"
              />
              <WarningText fs="0.7em" fw="500">
                {emailWarining}
              </WarningText>
            </FlexCol>
          </AddressInput>

          <AddressInput>
            <LabelText isLargerThan768={isLargerThan768}>Address</LabelText>
            <AddrInput
              name="ACCONDET_ADDRESS"
              value={formData.ACCONDET_ADDRESS}
              onChange={handleChange}
              placeholder="Address"
            />
          </AddressInput>
          <AddressInput>
            <LabelText isLargerThan768={isLargerThan768}>Country</LabelText>
            <AddrInput
              name="ACCONDET_COUNTRY"
              value={formData.ACCONDET_COUNTRY}
              onChange={handleChange}
              placeholder="Country"
            />
          </AddressInput>
          {/* <AddressInput>
            <LabelText isLargerThan768={isLargerThan768}>State</LabelText>
            <AddrInput
              name="ACCONDET_STATE"
              value={formData.ACCONDET_STATE}
              onChange={handleChange}
              placeholder="State"
            />
          </AddressInput> */}
          <AddressInput>
            <LabelText isLargerThan768={isLargerThan768}>State</LabelText>
            <AddrSelect
              name="ACCONDET_STATE"
              value={formData.ACCONDET_STATE}
              onChange={handleChange}
            >
              <option value="" disabled>
                Select a State
              </option>
              <option value="Dubai">Dubai</option>
              <option value="Sharjah">Sharjah</option>
              <option value="Ajman">Ajman</option>
              <option value="Umm Al Quwain">Umm Al Quwain</option>
              <option value="Umm Al Quwain">
                Abu Dhabi ⚠(currently Delivery Not Available)
              </option>
              <option value="Umm Al Quwain">
                Ras Al Khaimah ⚠(currently Delivery Not Available)
              </option>
              <option value="Umm Al Quwain">
                Fujairah ⚠(currently Delivery Not Available)
              </option>
            </AddrSelect>
          </AddressInput>

          <AddressInput>
            <LabelText isLargerThan768={isLargerThan768}>Street</LabelText>
            <AddrInput
              name="ACCONDET_STREET"
              value={formData.ACCONDET_STREET}
              onChange={handleChange}
              placeholder="Street"
            />
          </AddressInput>
          <AddressInput>
            <LabelText isLargerThan768={isLargerThan768}>ZIP Code</LabelText>
            <AddrInput
              name="ACCONDET_ZIPCODE"
              value={formData.ACCONDET_ZIPCODE}
              onChange={handleChange}
              placeholder="ZIP Code"
            />
          </AddressInput>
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
            // onCloseAddress()
          }}
        >
          Back
        </Button>
      </ModalFooter>
    </ModalContent>
  );
}

export default CustomerAddressSelection;
