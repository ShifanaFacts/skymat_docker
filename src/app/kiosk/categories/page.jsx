"use client";
import React,{useEffect} from "react";
import Categories from "@/components/kiosk/Categories";
import { useFilterContext } from "@/contexts/FilterContext";

//
const CategoriesPage = () => {
  const { setFilterLoading } = useFilterContext();
  //
  useEffect(() => {
    setFilterLoading(false);
  },[]);
  //
  return <Categories />;
};

export default CategoriesPage;
