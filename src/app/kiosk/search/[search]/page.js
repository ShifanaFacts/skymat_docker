'use client'

import React, { useEffect } from 'react'
import SearchProductListPage from  "@/components/kiosk/SearchProductList"
import { useParams } from 'next/navigation'
import { useFilterContext } from "@/contexts/FilterContext";
// 
const page = () => {
    const params = useParams()
    const searchFilterText = params.search[0]
 
    // 
  return <SearchProductListPage searchFilterText={searchFilterText}/>
}

export default page