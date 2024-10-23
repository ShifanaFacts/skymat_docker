"use client";
import React from "react";
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";
import UserCard from "../../../components/common/UserCard";
import MyOrders from '@/sections/MyOrders';
import { useLayoutEffect } from 'react';
import { redirect } from 'next/navigation';
import { useUserContext } from "@/contexts/UserContext";
import { useSnackbar } from "notistack";
import { usePathname } from "next/navigation";
// 

const UserProfile = () => {
// 
  const { enqueueSnackbar } = useSnackbar();  
  const {hasToken,triedLogin,setTriedLogin} = useUserContext();
  const pathname = usePathname()
  // 
  useLayoutEffect(() => {
    if(!hasToken){
      setTriedLogin(true)
      if(pathname!=="/online"){
        redirect("/online")
      }
    }
  }, [])


  return (
    <div className="flex flex-col md:flex-row gap-5 justify-center items-center md:justify-between p-5 md:p-8" >
      <UserCard />
      <MyOrders />
    </div>
  );
};

export default UserProfile;
