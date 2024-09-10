import React, { useState, useEffect } from "react";
import { useUserContext } from "@/contexts/UserContext";
import { useSnackbar } from "notistack";
import axios from "axios";
import { FaLocationCrosshairs } from "react-icons/fa6";
//
function OrderPlacedPopup({ editAddress, onClose,checkout }) {
  // style
  const header = "text-center font-bold text-black";
  //  hooks
  const [pickupPointAddress, setPickupPointAddress] = useState([]);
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
          const PickupPointList =
            response?.data[0]?.data?.contactDetails?.Table1;
          setPickupPointAddress(PickupPointList);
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
  //
  return (
    <>
      {(editAddress || checkout) && (
        <main className="fixed top-0 left-0 w-full h-full bg-white bg-opacity-30 flex justify-center items-center z-[999]">
          <div className="flex flex-col bg-white p-5 rounded-lg shadow-lg gap-2  md:w-8/12 w-11/12 max-h-[90vh] overflow-y-auto">
            {editAddress ? (
              <>
                {pickupPointAddress?.map((item, index) => (
                  <div className="rounded-md px-4 py-2 flex flex-col gap-2 shadow-md cursor-pointer hover:scale-[1.02] transition-transform duration-200 ease-in-out">
                    <div className="flex flex-row justify-between">
                      <p className="font-semibold text-xl ">Pickup Point</p>
                    </div>
                    <div className="flex flex-row items-center gap-5 ">
                      <p>
                        <FaLocationCrosshairs fontSize="2em" />
                      </p>
                      <div className="flex flex-col w-full">
                        <p className="font-semibold">{item?.PPM_NAME}</p>
                        <p>
                          {[item?.PPM_ADDRESS,item.PPM_STREET].filter(Boolean).join(",")}
                        </p>
                      </div>
                    </div>
                    {/* buttons */}
                  </div>
                ))}
              </>
            ) : (
              <>
                <div className={`${header}  text-2xl  md:text-4xl`}>
                  Order Placed
                </div>
                <div className=" flex flex-col items-center  ">
                  <p
                    className={`mb-4 text-2xl md:text-3xl tracking-wide text-emerald-500 ${header}`}
                  >
                    #5322
                  </p>
                </div>
              </>
            )}
            {editAddress && (
              <div className="b-0 flex justify-end">
                <button className="px-5  py-1 border-2 border-violet-500 rounded-md ">Confirm</button>
                <button className="p-5" onClick={onClose}>
                  Close
                </button>
              </div>
            )}
          </div>
        </main>
      )}
    </>
  );
}

export default OrderPlacedPopup;
