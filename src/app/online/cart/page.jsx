"use client";
import React, { useEffect, useState } from "react";
import styles from "@/styles/styles";
import CartOverview from "@/sections/CartOverview";
import CartItems from "@/sections/CartItems";
import CartTop from "@/components/common/CartTop";
import { useMediaQuery } from "@chakra-ui/react";
import axios from "axios";
import { useCartContext } from "@/contexts/CartContext";
import LoadingSpinner from "@/components/animated/Spinner";
import { useUserContext } from "@/contexts/UserContext";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Cart = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [triggerRefresh, setTriggerRefresh] = useState(0);

    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
    // context
    const {  updateCartCount,setGrandTotal,cartCount  } = useCartContext();
    const {  userId } = useUserContext();

    useEffect(() => {
        getCartDetails();
    }, [triggerRefresh, userId]);

    // functions

    const refreshPage = () => {
        setTriggerRefresh((prev) => prev + 1);
    };
    console.log(cartCount,"cartCount")
    const getCartDetails = async () => {
        setLoading(true);
        if (userId) {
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
        }else{
            setLoading(false);
        }
    };

    return (
        <>
            {loading && <LoadingSpinner />}
            <styles.styledElements.FlexContainer
                p={isLargerThan576 ? styles.paddings.large : styles.paddings.small}
                fldir="column"
                bgc={styles.colors.white[200]}
            >
                {/* <CartTop/> */}
                <styles.styledElements.FlexContainer
                    jc="space-between"
                    fldir={isLargerThan576 ? "row" : "column"}
                    gap="20px"
                >
                    <CartItems refreshPage={refreshPage} productsList={products} />
                    <CartOverview refreshPage={refreshPage}/>
                </styles.styledElements.FlexContainer>
            </styles.styledElements.FlexContainer>
        </>
    );
};

export default Cart;
