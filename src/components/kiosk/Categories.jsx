"use client";
import React, { useState, useEffect, useCallback } from "react";
import styled from "styled-components";
import { IoIosArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";
import { useUserContext } from "@/contexts/UserContext";
import { useFilterContext } from "@/contexts/FilterContext";
import ProductsSection from "@/components/kiosk/ProductsList";
import LoadingProduct from "@/components/common/LoadingProduct";
import axios from "axios";
import Link from "next/link";

// Constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Categories = () => {
  const [productCategories, setProductCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const router = useRouter();
  const { userId, isLoggedIn } = useUserContext();
  const { productFilter } = useFilterContext();

  useEffect(() => {
    getProductCategories();
  }, [isLoggedIn, userId,productFilter]);

  const getProductCategories = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.post(
        feAPI_opensection,
        {
          containerId: ["GetProductsCategory"],
          loginId: userId || "",
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (data?.[0]?.data?.categories) {
        setProductCategories(data[0].data.categories);
      } else {
        setProductCategories([]);
      }
    } catch (err) {
      setError("Error fetching product categories.");
      console.error("Error fetching product categories: ", err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const handleCategoryClick = useCallback(
    (categoryId) => {
      router.push(`/kiosk/categories/${categoryId}`);
    },
    [router]
  );

  if (loading) return <LoadingProduct />;
  if (error) return <p>{error}</p>;
 

  return (
   <>
      {productFilter &&  productFilter?.length>0 ? (
        <ProductsSection productsList={productFilter} />
      ) : (
        <div className="flex flex-wrap justify-center items-center gap-4 xl:gap-10 w-[100%] "  >

          {productCategories?.map((item, index) => (
            <Link href={`/kiosk/categories/${item?.STK_GRP1_DOCNO}`}>
              <div
                className=" kiosk-category-gradient sm:w-[500px] xl:w-[600px]  md:h-[180px]  h-40
                cursor-pointer rounded-2xl  flex flex-row justify-center items-center px-[30px] shadow-lg transition-transform duration-300 ease-in-out"
                key={index}
              >
                <div className="text-[30px] text-white flex-grow text-center text-nowrap">
                  {item?.STK_GRP1_DESC}
                </div>
                <IoIosArrowForward
                  style={{ color: "#fff", fontSize: "42px" }}
                />
              </div>
            </Link>
          ))}
            <div className=" sm:w-[500px] xl:w-[600px]    h-2 flex flex-row " > </div>
          </div>
          
      )}
    
    </>
  );
};

export default Categories;
