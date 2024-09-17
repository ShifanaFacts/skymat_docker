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

// Styled Components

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

  console.log(productFilter, "productFilter");

  return (
   <>
      {productFilter &&  productFilter?.length>0 ? (
        <ProductsSection productsList={productFilter} />
      ) : (
        <div className="flex items-center justify-center flex-wrap gap-7 w-[85%] m-auto ">
          {productCategories?.map((item, index) => (
            <Link href={`/kiosk/categories/${item?.STK_GRP2_DOCNO}`}>
              <div
                className=" kiosk-category-gradient md:w-[600px] md:h-[180px] w-80 h-40
         cursor-pointer rounded-2xl  flex flex-row justify-center items-center px-[30px] shadow-lg transition-transform duration-300 ease-in-out"
                key={index}
              >
                <div className="text-[30px] text-white flex-grow text-center">
                  {item?.STK_GRP2_DESC}
                </div>
                <IoIosArrowForward
                  style={{ color: "#fff", fontSize: "42px" }}
                />
              </div>
            </Link>
          ))}
          {[...Array(2)].map((_, i) => (
            <div
              className="kiosk-category-gradient w-[600px] h-[180px]
         cursor-pointer rounded-lg flex justify-center items-center px-[30px] shadow-lg transition-transform duration-300 ease-in-out"
              key={`hidden-${i}`}
              style={{ visibility: "hidden" }}
            >
              <div className="text-[30px] text-white flex-grow text-center" />
              <IoIosArrowForward style={{ color: "#fff", fontSize: "42px" }} />
            </div>
          ))}
          </div>
      )}
    </>
  );
};

export default Categories;
