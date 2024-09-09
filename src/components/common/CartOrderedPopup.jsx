import Link from "next/link";
import React from "react";

function CartOrderedPopup({ setCartIsEmptyPopUp }) {
  return (
    <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-10 rounded-lg shadow-lg gap-5">
        <div className="text-left text-red-500">Your Cart Is Empty!</div>
        <div className=" flex flex-col items-center  p-6">
          <p className="mb-4 text-xl font-semibold">
            What Would You Like To Do?
          </p>
          <button
            className=" px-4 py-2 shadow-lg font-medium w-full rounded hover:scale-110 transition duration-300"
            onClick={() => setCartIsEmptyPopUp(false)}
          >
            <Link href="/online/cart/">RETURN TO CART</Link>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartOrderedPopup;
