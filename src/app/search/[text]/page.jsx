"use client";
import React, { useEffect, useState } from "react";
import ProductsListView from "@/sections/ProductsListView";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { useFilterContext } from "@/contexts/FilterContext";
import LoadingSpinner from '@/components/animated/Spinner';


// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Searched = () => {
    const params = useParams();
    const router = useRouter();
    const [productsList, setProductsList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchText, setSearchText] = useState(params?.text);

    // context
    const { productFilter, updateFilter } = useFilterContext();

    //   category id from URL
    const categoryId = params?.slug?.[0];

    useEffect(() => {
        console.log(productFilter, 'productFIlter')
    }, [productFilter])
    useEffect(() => {
        if (categoryId) {
            getProducts(categoryId);
        }
    }, [categoryId]);
    // getting products from selected category from FEAPI
    const getProducts = async (categoryId) => {
        setLoading(true);
        try {
            const productsList = await axios.post(
                feAPI_opensection,
                {
                    containerId: ["GetProductsFromCategory"],
                    loginId: "",
                    categoryId: Number(categoryId),
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            if (productsList?.data?.[0]?.data?.products) {
                const productsData = productsList?.data?.[0]?.data?.products;
                // STKMST_DESC
                //STKMST_MAXQTY
                // STKMST_MINQTY
                // STKPRICE_PRICE
                // STK_GRP2_DESC
                // STK_GRP2_DOCNO
                setProductsList(productsData);
                setLoading(false);
            }else{
                setLoading(false);
            }
        } catch (err) {
            setLoading(false);
            setError("Error fetching products list.");
            console.error("Error fetching products list: ", err);
        }
    };
    return (
        <>
            {loading && <LoadingSpinner />}
            {error && <p>error</p>}
            <ProductsListView productsList={productsList} loading={loading} />;
        </>
    )



};

export default Searched;
