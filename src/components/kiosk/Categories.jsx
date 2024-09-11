"use client";
import React, { useState, useEffect, useCallback } from "react";
import styled from "styled-components";
import { IoIosArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";
import { useUserContext } from "@/contexts/UserContext";
import axios from "axios";

// Styled Components
const GlassMorphConatiner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 30px;
  width: 85%;
  height: 75%;
  padding: 20px;
  margin: auto;
`;

const Tile = styled.div`
  width: 600px;
  height: 180px;
  cursor: pointer;
  background: linear-gradient(145deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1));
  border-radius: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 30px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s, box-shadow 0.3s;
  
  &:hover {
    transform: scale(1.05);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  }

  &:active {
    transform: scale(1);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
  }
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
    <GlassMorphConatiner>
      {productCategories?.map((item, index) => (
        <Tile key={index} onClick={() => handleCategoryClick(item?.STK_GRP2_DOCNO)}>
          <StyledTitle>{item?.STK_GRP2_DESC}</StyledTitle>
          <IoIosArrowForward style={{ color: "#fff", fontSize: "42px" }} />
        </Tile>
      ))}
      {[...Array(2)].map((_, i) => (
        <Tile key={`hidden-${i}`} style={{ visibility: "hidden" }}>
          <StyledTitle />
          <IoIosArrowForward style={{ color: "#fff", fontSize: "42px" }} />
        </Tile>
      ))}
    </GlassMorphConatiner>
  );
};

export default Categories;
