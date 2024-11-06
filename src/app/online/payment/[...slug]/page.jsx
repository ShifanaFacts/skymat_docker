"use client"

import PaymentSuccessPopup from "@/components/common/PaymentSuccess/PaymentSuccess";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import React from 'react'
import { useRouter } from "next/navigation";


const page = () => {

    const [showSuccessPopup, setShowSuccessPopup] = useState(false);
    const [orderId, setOrderId] = useState(null);
    const [paymentStatus, setPaymentStatus] = useState("")

    const params = useParams();
    const router = useRouter();

    useEffect(() => {
        if (params?.slug) {
            const urlparams = params.slug;
            setShowSuccessPopup(true);
            setPaymentStatus(urlparams?.[0]);
            setOrderId(urlparams?.[1]);
        }
    }, [params]);

    return (
        <>
            <PaymentSuccessPopup
                isVisible={showSuccessPopup}
                onClose={() => {
                    setShowSuccessPopup(false);
                    router.push("/online/cart");
                }}
                orderId={orderId}
                paymentStatus={paymentStatus}
            />
        </>
    );
}

export default page;
