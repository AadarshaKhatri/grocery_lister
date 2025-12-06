"use client"

import GroceryTable from "../Layout/components/GroceryTable"
import LayoutWrapper from "../Layout/LayoutWrapper"
import { useEffect, useState } from "react"
import {   getUserRole } from "@/app/(not_authenticated)/session"
import HouseSearch from "../Layout/components/HouseSearch"
import { toast } from "sonner"
import HeaderSec from "../Layout/components/HeaderSec"
import HouseInfo from "../Layout/components/HouseInfo"
import AddGroceries from "../Layout/components/AddGroceries"
import Loader from "../Layout/components/Loader"

import RecieptSection from "../Layout/components/RecieptSection"
import SplitGroceries from "../Layout/components/SplitGroceries"

const Dashboard = () => {

  const [user, setUser] = useState<boolean | null>(null)
  const [loading,setLoading] = useState<boolean>(true)

  useEffect(()=>{
    async function fetch_user_information() {
      const user = await getUserRole()
      if(!user){
        setUser(null)
        toast.error("Failed to get User Information!")
      
      }
      
      setUser(user?.in_house ?? null)
      setLoading(false)
    }
    fetch_user_information()
  },[])

  if(loading){
    return (
      <LayoutWrapper>
        <Loader/>
      </LayoutWrapper>
    )
  }
  return (
    <LayoutWrapper>
      {
         !user ?
        (
        <HouseSearch/>
        )
        :
        (
          <div className="w-full">
            <div className="flex gap-2 w-full">
             <HeaderSec/>
            </div>

            <div className="w-full">
              <HouseInfo/>
              </div>
            
            <div className="w-full">
             
              <RecieptSection/>

            </div>
            <div className="pb-10 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
              {/* Title */}
              <div className="w-full hidden md:w-auto md:flex justify-center md:justify-start">
                <h4></h4>
              </div>

              {/* Buttons */}
              <div className="w-full md:w-auto flex justify-center md:justify-end items-center gap-4 md:gap-4">
                <AddGroceries />
                <SplitGroceries/>
              </div>
            </div>

           
            {/* Table Componenet*/}
            <div className="w-full">
              
              <GroceryTable/>
            </div>
          </div>
        )
      }
    </LayoutWrapper>
  )
}

export default Dashboard