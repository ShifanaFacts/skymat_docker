import React, { useState, useEffect } from "react";
import { VscDebugContinueSmall } from "react-icons/vsc";
import { FaLocationCrosshairs } from "react-icons/fa6";
import Link from "next/link";

//
function OrderPlacedPopup({
  editAddress,
  onClose,
  checkout,
  setSelectedAddress,
  selectedAddress,
  pickupPointAddress,
}) {
  // style
  const header = "text-center font-bold text-black";
  console.log(selectedAddress, "selectedAddress");
  //
  return (
    <>
      {(editAddress || checkout) && (
        <main className="fixed top-0 left-0 w-full h-full bg-white bg-opacity-30 flex justify-center items-center z-[999]">
          <div className="flex flex-col bg-white p-5 rounded-lg shadow-lg gap-2  md:w-8/12 w-11/12 max-h-[90vh] overflow-y-auto">
            {editAddress ? (
              <>
                {pickupPointAddress?.map((item, index) => (
                  <div
                    className={`rounded-md px-4
                   py-5 flex flex-col gap-2 shadow-md
                    cursor-pointer hover:scale-[1.02]
                     transition-transform duration-200 ease-in-out ${
                       selectedAddress?.PPM_UID === item?.PPM_UID
                         ? "bg-zinc-200"
                         : "bg-[#ffffff]"
                     }`}
                    onClick={() => setSelectedAddress(item)}
                  >
                    <div className="flex flex-row items-center gap-5 ">
                      <p>
                        <FaLocationCrosshairs fontSize="2em" />{" "}
                      </p>
                      <div className="flex flex-col w-full">
                        <p className="font-semibold">{item?.PPM_NAME}</p>
                        <p>
                          {[item?.PPM_ADDRESS, item?.PPM_STREET]
                            .filter(Boolean)
                            .join(",")}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center">
                <img
                  src="/assets/icons/done.png"
                  alt=""
                  height="90px"
                  width="90px"
                />
                <p className={`${header}  text-2xl  md:text-4xl`}>
                  Order Placed
                </p>
                <div className=" flex flex-col items-center  ">
                  <p
                    className={`mb-4 text-2xl md:text-3xl tracking-wide text-emerald-500 ${header}`}
                  >
                    #5322
                  </p>
                </div>
                <div
                  className={`rounded-md px-4 w-full
                   py-5 flex flex-col gap-2 shadow-md 
                    cursor-pointer hover:scale-[1.02]
                     transition-transform duration-200 ease-in-out }`}
                >
                  <p>Pickup Point </p>
                  <div className="flex flex-col w-full">
                    {/* <p className="font-semibold">{selectedAddress?.PPM_NAME}</p> */}
                    <p className="font-semibold">Lorem, ipsum.</p>
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Corporis, culpa!
                    {/* <p>
                      {[
                        selectedAddress?.PPM_ADDRESS,
                        selectedAddress?.PPM_STREET,
                      ]
                        .filter(Boolean)
                        .join(",")}
                    </p> */}
                  </div>
                </div>
                <div
                  className={` kiosk-continue-gradient w-3/12 mt-4 flex justify-center items-center rounded-md`}
                >
                  <Link href="/kiosk/categories">Continue Shopping</Link>
                  <VscDebugContinueSmall style={{ fontSize: "20px" }} />
                </div>
              </div>
            )}
            {editAddress && (
              <div className="b-0 flex justify-end gap-3">
                <button
                  className={`px-5 py-2  border-violet-500 rounded-md text-white kiosk-checkout-gradient `}
                  onClick={onClose}
                >
                  Confirm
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
