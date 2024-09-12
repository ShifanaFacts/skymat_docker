import React, { useState,useEffect  } from "react";
import { FaLocationCrosshairs } from "react-icons/fa6";
import { MdEditLocationAlt } from "react-icons/md";
import OrderPlacedPopup from "./OrderPlacedPopup";
import { useUserContext } from "@/contexts/UserContext";
import { useSnackbar } from "notistack";
import axios from "axios";
//
function AddressCart({}) {
 
  //hooks
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [editAddress, setEditAddress] = useState(false);
  const [pickupPointAddress, setPickupPointAddress] = useState([]);
  //
  console.log(selectedAddress,"selectedAddress")
    // constants
    const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
    const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;
  
    // context
    const { userId } = useUserContext();
    const { enqueueSnackbar } = useSnackbar();
  // fetch customer address list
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
          const PickupPointList =response?.data[0]?.data?.contactDetails?.Table1;
          setPickupPointAddress(PickupPointList);
          setSelectedAddress(PickupPointList[0])
            
        }
      } catch (err) {
        enqueueSnackbar(`Something went wrong ${err}`, {
          autoHideDuration: 3000,
          variant: "error",
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
        });
      }
    } else {
      enqueueSnackbar("Please login again", {
        autoHideDuration: 3000,
        variant: "warning",
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
      });
    }
  };
    // rendering
    useEffect(() => {
      if (userId) {
        GetCustomerAddress();
      }
    }, [userId]);
  return (
    <main className="bg-[#ffffff80] rounded-md px-4 py-2 flex flex-col gap-2">
      <div className="flex flex-row justify-between">
        <p className="font-semibold text-xl ">Pickup Point</p>
        <MdEditLocationAlt
          fontSize="1.5em"
          cursor="pointer"
          onClick={() => setEditAddress(true)}
        />
      </div>
      <div className="flex flex-row items-center gap-8 bg-white p-2 rounded-md shadow-md">
        <p>
          <FaLocationCrosshairs fontSize="2em" />
        </p>
        <div className="flex flex-col gap-3">
          <p>{selectedAddress?.PPM_NAME}</p>
          <p> {[selectedAddress?.PPM_ADDRESS, selectedAddress?.PPM_STREET].filter(Boolean).join(",")}
          </p>
        </div>
      </div>
      {editAddress && (
        <OrderPlacedPopup
          editAddress={editAddress}
          onClose={() => setEditAddress(false)}
          setSelectedAddress={setSelectedAddress}
          selectedAddress={selectedAddress}
          pickupPointAddress={pickupPointAddress}
        />
      )}
    </main>
  );
}

export default AddressCart;
