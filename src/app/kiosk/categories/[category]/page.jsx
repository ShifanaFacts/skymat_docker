'use client'
import React, { useState, useEffect } from 'react'
import ProductsSection from '@/components/kiosk/ProductsList';
import { useParams } from 'next/navigation';
import axios from "axios";
import { useUserContext } from "@/contexts/UserContext";
import NoData from '@/components/kiosk/NoDataKiosk';


// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const CategoryDetails = () => {
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // context
  const { userId, isLoggedIn } = useUserContext();

  const params = useParams();
  const category = params?.category;

  useEffect(() => {
    getProducts(category)
  }, [category])



  const getProducts = async (category) => {
    setLoading(true);
    if (userId) {
      try {
        const productsList = await axios.post(
          feAPI_opensection,
          {
            containerId: ["GetProductsFromCategory"],
            loginId: userId,
            categoryId: Number(category),
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (productsList?.data?.[0]?.data?.products) {
          const productsData = productsList?.data?.[0]?.data?.products;
          setProductsList(productsData);
          setLoading(false);
        }
      } catch (err) {
        setLoading(false);
        setError("Error fetching products list.");
        console.error("Error fetching products list: ", err);
      }
    }
  };

  if (productsList?.length === 0) {
    return <NoData/>
  }

  return (
    <ProductsSection productsList={productsList} loading={loading} />
  )
}

export default CategoryDetails