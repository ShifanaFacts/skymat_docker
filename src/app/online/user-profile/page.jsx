"use client";
import React from "react";
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";
import UserCard from "../../../components/common/UserCard";
import MyOrders from '@/sections/MyOrders';
import { useLayoutEffect } from 'react';
import { redirect } from 'next/navigation';
import { useSnackbar } from "notistack";
// 

const UserProfile = () => {
// 
  const { enqueueSnackbar } = useSnackbar();  
  // 
  useLayoutEffect(() => {
    const isAuth = localStorage.getItem("token");
    if(!isAuth){
      enqueueSnackbar("Login to view your profile", {
        autoHideDuration: 3000,
        variant: "success",
      });
      redirect("/online")
    }
  }, [])

  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  return (
    <div className="flex flex-col md:flex-row gap-5 justify-center items-center md:justify-between p-5 md:p-8"  p={isLargerThan576 ? styles.paddings.large : styles.paddings.medium}>
      <UserCard />
      <MyOrders />
    </div>
  );
};

export default UserProfile;
