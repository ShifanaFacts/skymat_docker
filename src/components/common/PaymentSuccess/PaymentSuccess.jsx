'use client';

import { useEffect } from 'react';

export default function PaymentSuccessPopup({ isVisible, onClose, orderId, paymentStatus }) {
    if (!isVisible) return null;


    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[2147483647]">
            <div className="relative bg-white p-8 w-full max-w-md rounded-xl shadow-lg overflow-hidden">
                {/* Glowing Effect */}
                <div className="absolute -inset-0.5 rounded-xl blur-xl animate-pulse"></div>

                {/* Popup Content */}
                <div className="relative z-10">
                    {/* <div className="flex justify-end items-center">
                       
                        <button
                            className="text-gray-500 hover:text-gray-700 text-2xl"
                            onClick={onClose}
                        >
                            &times;
                        </button>
                    </div> */}
                    <div className="flex justify-center items-center">
                    <h2 className="text-3xl font-bold text-gray-800 drop-shadow-lg">Payment {paymentStatus}!</h2>
                    </div>
                    {
                        (paymentStatus === "Success") ? (
                            <div className="mt-4 text-center text-gray-700">
                                <p className="text-lg">Your payment was processed successfully.</p>
                                <p className="mt-2 text-xl font-semibold">
                                    Order ID: <span className="text-purple-600 font-bold">{orderId}</span>
                                </p>
                                <p className="mt-2 text-sm">Thank you for your purchase!</p>
                            </div>
                        ) : (
                            <div className="mt-4 text-center text-gray-700">
                                <p className="text-lg">Your payment attempt failed!</p>
                                <p className="mt-2 text-xl font-semibold">
                                    Order ID: <span className="text-purple-600 font-bold">{orderId}</span>
                                </p>
                                <p className="mt-2 text-sm">Please try again!</p>
                            </div>
                        )
                    }

                    <div className="mt-6 flex justify-center">
                        <button
                            onClick={onClose}
                            className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-md hover:from-purple-700 hover:to-indigo-700 transition duration-200 shadow-lg transform hover:scale-105"
                        >
                            Continue
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
