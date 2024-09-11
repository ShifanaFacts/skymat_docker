"use client";
import React, { useState, useEffect, useCallback } from "react";
import styled from "styled-components";
import { IoIosArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";
import { useUserContext } from "@/contexts/UserContext";
import axios from "axios";
import Link from "next/link";

// Styled Components

const Tile = styled.div`
  width: 600px;
  height: 180px;
  cursor: pointer;
  
  border-radius: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 30px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s, box-shadow 0.3s;
  

`;

const StyledTitle = styled.h1`
  font-size: 30px;
  color: #fff;
  flex-grow: 1;
  text-align: center;
`;

// Constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Categories = () => {
  const [productCategories, setProductCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const router = useRouter();
  const { userId, isLoggedIn } = useUserContext();

  useEffect(() => {
    getProductCategories();
  }, [isLoggedIn, userId]);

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
          }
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

  const handleCategoryClick = useCallback((categoryId) => {
    router.push(`/kiosk/categories/${categoryId}`);
  }, [router]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
 
  

  return (
    <div className="flex items-center justify-center flex-wrap gap-7 w-[85%] p-5 m-auto">
      {productCategories?.map((item, index) => (
        <Link href={`/kiosk/categories/${item?.STK_GRP2_DOCNO}`}>
        <div className=" kiosk-category-gradient w-[600px] h-[180px]
         cursor-pointer rounded-md md:rounded-2xl flex flex-row justify-center items-center px-[30px] shadow-lg transition-transform duration-300 ease-in-out" key={index} >
          <StyledTitle>{item?.STK_GRP2_DESC}</StyledTitle>
          <IoIosArrowForward style={{ color: "#fff", fontSize: "42px" }} />
        </div>
        </Link>
      ))}
      {[...Array(2)].map((_, i) => (
        <div className="kiosk-category-gradient w-[600px] h-[180px]
         cursor-pointer rounded-lg flex justify-center items-center px-[30px] shadow-lg transition-transform duration-300 ease-in-out" key={`hidden-${i}`} style={{ visibility: "hidden" }}>
          <StyledTitle />
          <IoIosArrowForward style={{ color: "#fff", fontSize: "42px" }} />
        </div>
      ))}
    </div>
  );
};

export default Categories;
