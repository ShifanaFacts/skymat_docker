"use client";
import React, { useState, useEffect } from "react";
import { FaLocationCrosshairs } from "react-icons/fa6";
import { MdEditLocationAlt } from "react-icons/md";
import OrderPlacedPopup from "./OrderPlacedPopup";
import { useUserContext } from "@/contexts/UserContext";
import { useSnackbar } from "notistack";
import axios from "axios";
import { Radio, RadioGroup, Stack } from "@chakra-ui/react";
import { BsNutFill } from "react-icons/bs";
function AddressCart({ showPickPoint = false, getCloseClick, showPopup }) {
  //hooks
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [editAddress, setEditAddress] = useState(false);
  const [pickupPointAddress, setPickupPointAddress] = useState([]);
  const [pickPoints, setPickPoints] = useState([]);
  const [kioskSelectedLocation, setKioskSelectedLocation] = useState("");
  const [kioskSelectedchange, setKioskSelectedchange] = useState(false);
  const [locValue, setLocValue] = useState("");

  // constants
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;




  // after selection
  const handleConfirmLocationClick = () => {
    setKioskSelectedchange(loc => !loc);
    localStorage.setItem("kiosk_loc", locValue);
    setTimeout(() => {
      getCloseClick();
    }, 100); 
  };
  
  //
  // rendering
  useEffect(() => {
    GetPickUpPoints();
  }, [kioskSelectedchange]);


  //
  const GetPickUpPoints = async () => {
    try {
      const response = await axios.post(
        feAPI_opensection,
        {
          containerId: ["GetPickupPoints"],
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response?.data?.[0]?.data?.pickuppoints) {
        const theData = response?.data?.[0]?.data?.pickuppoints;
        const defaultAddress = theData?.find(
          (item) => item?.PPM_DOCNO == localStorage?.getItem("kiosk_loc")
        );
        setPickupPointAddress(theData);
        setSelectedAddress(defaultAddress);
        setPickPoints(theData);
      }
    } catch (err) {
      console.log(err);
    }
  };
  //
  // Handle the selection of a location in the RadioGroup
  const handleLocationSelection = (e) => {
    setLocValue(e);
  };
  //
  const DefaultLocationSelectionPOPUp = () => {
    return (
      <main className="bg-[#ffffffbf] rounded-md px-4 py-2 flex flex-col gap-2">
        <div className="flex justify-center mb-5">SELECT OUTLET</div>

        <RadioGroup
          onChange={(e) => handleLocationSelection(e)}
          value={locValue}
        >
          <Stack direction="column">
            {pickPoints?.map((location, i) => {
              return (
                <Radio key={i} value={location.PPM_DOCNO}>
                  {location.PPM_ADDRESS}
                </Radio>
              );
            })}
          </Stack>
        </RadioGroup>

        <div className="flex justify-center mt-5">
          <button
            className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
            onClick={handleConfirmLocationClick}
          >
            Confirm Location
          </button>
        </div>
      </main>
    );
  };
  return (
    <div key={kioskSelectedLocation}>
      {showPickPoint ? (
        <DefaultLocationSelectionPOPUp />
      ) : (
        selectedAddress && (
          <main className="bg-[#ffffffbf] rounded-md px-4 py-2 flex flex-col gap-2">
            <div className="flex flex-row justify-between">
              <p className="font-semibold text-xl ">Pickup Point</p>
              <MdEditLocationAlt
                fontSize="1.5em"
                cursor="pointer"
                onClick={() => setEditAddress(true)}
                color="#66319c"
              />
            </div>
            <div className="flex flex-row items-center gap-8 bg-white p-2 rounded-md shadow-md">
              <p>
                <FaLocationCrosshairs fontSize="2em" color="#66319c" />
              </p>
              <div className="flex flex-col gap-3">
                <p>{selectedAddress?.PPM_NAME}</p>
                <p>
                  {[selectedAddress?.PPM_ADDRESS, selectedAddress?.PPM_STREET]
                    .filter(Boolean)
                    .join(",")}
                </p>
              </div>
            </div>
          </main>
        )
      )}
      {editAddress && (
        <OrderPlacedPopup
          editAddress={editAddress}
          onClose={() => setEditAddress(false)}
          setSelectedAddress={setSelectedAddress}
          selectedAddress={selectedAddress}
          pickupPointAddress={pickupPointAddress}
        />
      )}
    </div>
  );
}

export default AddressCart;
