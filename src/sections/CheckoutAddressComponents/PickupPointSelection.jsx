'use client'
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
import {HiOutlinePencil} from "react-icons/hi";
import styled from "styled-components";
import { useUserContext } from "@/contexts/UserContext";
import { useSnackbar } from "notistack";
import axios from "axios";
import PickUpPointGeoMap from "@/components/common/GeoMap/PickUpPointGeoMap";
import { GrWorkshop } from "react-icons/gr";
import { IoTimeOutline } from "react-icons/io5";
// styles

const WarningText = styled(Text)`
  font-size: ${(props) => props.fs || "1em"};
  font-weight: ${(props) => props.fw || 600};
  color: #e60000;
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

  transform: ${(props) => (props.isSelected ? "scale(1.03)" : "none")};
`;
function PickupPointSelection({
  setModalView,
  setTheSeletedAddress,
  setListRefresh,
  pickupPointAddress,
  customerAddressList
}) {
  // constants
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

  const modalBodyRef = useRef(null); // body scroll
  const { userId } = useUserContext();
  const { enqueueSnackbar } = useSnackbar();
  const [pickupPointSelected, setPickupPointSelected] = useState(null);
  const [addrAlreadySelected, setAddrAlreadySelected] = useState("");
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");
  const [formData, setFormData] = useState({
        ADDRTYPE:"PPM",
        ACCONDET_NAME: "",
        ACCONDET_ADDRESS: "",
        ACCONDET_COUNTRY: "",
        ACCONDET_STATE: "",
        ACCONDET_STREET: "",
        ACCONDET_ZIPCODE: "",
        ACCONDET_DEFAULT: 0,
        ACCONDET_GEO_LAT: "",
        ACCONDET_GEO_LONG: "",

  });



const assignSavedValues=(item)=>{
  setAddrAlreadySelected("")
    setFormData({
        ADDRTYPE:"PPM",
        ACCONDET_NAME: item.PPM_NAME,
        ACCONDET_ADDRESS: item.PPM_ADDRESS,
        ACCONDET_COUNTRY: item.PPM_COUNTRY,
        ACCONDET_STATE: item.PPM_STATE,
        ACCONDET_STREET: item.PPM_STREET,
        ACCONDET_ZIPCODE: item.PPM_ZIPCODE,
        ACCONDET_DEFAULT: 0,
        ACCONDET_GEO_LAT: item.PPM_GEO_LAT,
        ACCONDET_GEO_LONG: item.PPM_GEO_LONG,
        ACCONDET_PPM_DOCNO: item.PPM_DOCNO,
      });
}

  // save function
  const savePickupPointDetails = async () => {
    if (userId) {
      if(customerAddressList?.some(list=>list.ACCONDET_PPM_DOCNO ==pickupPointSelected?.PPM_DOCNO))
          { return setAddrAlreadySelected("This Pickup Point is Already selected")}
     
        

      try {
        const token = localStorage.getItem('token'); 

        const response = await axios.post(
          '/api/secure_gate',
          {
            containerId: ["SaveContactDetails"],
            userloginid: userId,
            data: formData,
          },
          {
            headers: {
              Authorization: token ? `Bearer ${token}` : '',
              "Content-Type": "application/json",
            },
          }
        );

        if (response) {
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
        <Text>Select a Point</Text>
 

      </ModalHeader>

      <ModalBody
        style={{
          display: "flex",
          flexDirection: isLargerThan768 ? "row" : "column",
          gap: "10px",
        }}
        ref={modalBodyRef}
      >
        <Box flex="1"  display="flex" flexDirection="column">
          {/* geo map  */}
          <PickUpPointGeoMap
            pickupPointAddress={pickupPointAddress}
            setPickupPointSelected={setPickupPointSelected}
            pickupPointSelected={pickupPointSelected}
            assignSavedValues={assignSavedValues}
          />
        </Box>
       <Box flex="1" >
        {addrAlreadySelected && <Text color="#e60000" fontWeight={500}>{addrAlreadySelected}</Text>}
          {/* ------------------------------list -------------------------- */}
          {pickupPointAddress?.length > 0 &&
                pickupPointAddress?.map((item, index) => (
                  <StyledBox
                    key={index}
                    isSelected={pickupPointSelected?.PPM_UID === item.PPM_UID}
                    onClick={() => {setPickupPointSelected(item);assignSavedValues(item)}}
                  >
                    <Box
                      display="flex"
                      alignItems="center"
                    >
                      <Box display="flex" flexDirection="row" gap={2}   alignItems="center">
                      <GrWorkshop
                            fontSize="1.2em"
                          />
                        <Box display="flex" flexDirection="column">
                          <Box>
                            <Text fontWeight="bold">{item.PPM_ADDRESS}</Text>
                            <Text fontSize="sm" color="gray.600">
                              {[
                                item.PPM_ADDRESS?.includes("/")
                                  ? item.ACCONDET_ADDRESS.split("/")[0]
                                  : item.ACCONDET_ADDRESS,
                                item.ACCONDET_COUNTRY,
                                item.ACCONDET_STATE,
                                item.ACCONDET_STREET,
                              ]
                                ?.filter(Boolean)
                                ?.join(", ")}
                            </Text>

                            <Text fontSize="sm" color="gray.600">
                              {item.ACCONDET_MOBILE ?? ""}
                            </Text>
                          </Box>
                          <Box display="flex" flexDirection="row" alignItems="center" gap={2}>
                          <IoTimeOutline /> 24 hours
                            </Box>
                          
                        </Box>
                      </Box>
               
                    </Box>
                  </StyledBox>
                ))}

       </Box>
      </ModalBody>

      <ModalFooter>
        <Button colorScheme="blue" mr="3" onClick={savePickupPointDetails}>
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
}

export default PickupPointSelection;
