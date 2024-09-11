import React, { useState } from "react";
import { FaLocationCrosshairs } from "react-icons/fa6";
import { MdEditLocationAlt } from "react-icons/md";
import OrderPlacedPopup  from "./OrderPlacedPopup"
//
function AddressCart({}) {
    //hooks
const [editAddress,setEditAddress] = useState(false)
    // 
  return (
    <main className="bg-[#ffffff80] rounded-md px-4 py-2 flex flex-col gap-2">
      <div className="flex flex-row justify-between">
        <p className="font-semibold text-xl ">Pickup Point</p>
        <MdEditLocationAlt fontSize="1.5em" cursor="pointer" onClick={()=>setEditAddress(true)}/>
      </div>
      <div className="flex flex-row items-center gap-5">
        <p>
          <FaLocationCrosshairs fontSize="2em" />
        </p>
        <div className="flex flex-col">
          <p>Lorem, ipsum.</p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum,
            molestias.
          </p>
        </div>
      </div>
      {editAddress &&  <OrderPlacedPopup editAddress={editAddress} onClose={()=>setEditAddress(false)}/>}
     
    </main>
  );
}

export default AddressCart;
