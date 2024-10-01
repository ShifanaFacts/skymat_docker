"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useRouter } from "next/navigation";
import styles from "@/styles/styles";
import CartOverview from "@/sections/CartOverview";
import CartItems from "@/sections/CartItems";
import CartTop from "@/components/common/CartTop";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import { useCartContext } from "@/contexts/CartContext";
import LoadingSpinner from "@/components/animated/Spinner";
import { useUserContext } from "@/contexts/UserContext";
import GradientCard from "@/components/common/NewProductsCard";
import { useSearchParams } from "next/navigation";
import PaymentSuccessPopup from '@/components/common/PaymentSuccess/PaymentSuccess';

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Cart = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [triggerRefresh, setTriggerRefresh] = useState(0);
    const [showSuccessPopup, setShowSuccessPopup] = useState(false);
    const [uniqueToken, setUniqueToken] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState(false);
    const [orderid, setOrderid] = useState(false);

    // hooks
    const router = useRouter();
    // const searchParams = useSearchParams();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setUniqueToken(token);
        };
        // const py_method = searchParams.get('payment');
        // if (py_method) {
        //     setPaymentStatus(py_method);
        // }
        // const ord_id = searchParams.get('order_id');
        // if (ord_id) {
        //     setOrderid(ord_id);
        // }
    }, []);

    useEffect(() => {
        if (paymentStatus === 'success') {
            setShowSuccessPopup(true);
        }
    }, [paymentStatus]);

    // context
    const { updateCartCount, setGrandTotal, cartCount, setUserLogin } = useCartContext();
    const { userId, setIsLoggedIn, isLoggedIn } = useUserContext();

    useEffect(() => {
        getCartDetails();
    }, [triggerRefresh, userId, isLoggedIn]);

    // functions
    const refreshPage = () => {
        setTriggerRefresh((prev) => prev + 1);
    };

    const getCartDetails = async () => {
        setUserLogin(true);
        if (uniqueToken) {
            setIsLoggedIn(true);
            setLoading(true);
            try {
                const productsList = await axios.post(
                    feAPI_opensection,
                    {
                        containerId: ["GetCartDetails"],
                        customerID: userId,
                    },
                    {
                        headers: {
                            "Content-Type": "application/json",
                        },
                    }
                );

                if (productsList?.data?.[0]?.data?.cartItems) {
                    const productsData = productsList?.data?.[0]?.data?.cartItems?.Table;
                    const cartOverview = productsList?.data?.[0]?.data?.cartItems?.Table1;

                    setProducts(productsData);
                    updateCartCount(productsData?.length);
                    setGrandTotal(cartOverview?.[0]?.CART_TOTAL);
                    setLoading(false);
                }
            } catch (err) {
                setLoading(false);
                console.error("Error fetching products list: ", err);
            }
        } else {
            setLoading(false);
            setIsLoggedIn(false);
        }
    };

    return (
        <Suspense fallback={<LoadingSpinner />}> {/* Wrap your component with Suspense */}
            <PaymentSuccessPopup
                isVisible={showSuccessPopup}
                onClose={() => {
                    setShowSuccessPopup(false);
                    router.replace('/online/cart');
                }}
                orderId={orderid}
            />
            {loading && <LoadingSpinner />}
            <div className="flex flex-col bg-white p-5 lg:p-8">
                {/* <CartTop/> */}
                <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">
                    <CartItems refreshPage={refreshPage} productsList={products} />
                    <CartOverview refreshPage={refreshPage} />
                </div>
                <p className="font-bold text-2xl tracking-wide pt-3">Recommended for you</p>
                <GradientCard />
            </div>
        </Suspense>
    );
};

export default Cart;
