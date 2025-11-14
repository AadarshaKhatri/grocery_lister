"use client"

import GroceryTable from "../Layout/components/GroceryTable"
import LayoutWrapper from "../Layout/LayoutWrapper"
import { useEffect, useState } from "react"
import {  getUser } from "@/app/(not_authenticated)/session"
import HouseSearch from "../Layout/components/HouseSearch"
import { user_model } from "@/app/generated/prisma"
import { toast } from "sonner"
import HeaderSec from "../Layout/components/HeaderSec"
import HouseInfo from "../Layout/components/HouseInfo"
import AddGroceries from "../Layout/components/AddGroceries"
import Loader from "../Layout/components/Loader"
import { Button } from "@/components/ui/button";
import RecieptSection from "../Layout/components/RecieptSection"

const Dashboard = () => {

  const [user, setUser] = useState<user_model | null>(null)
  const [loading,setLoading] = useState<boolean>(true)

  useEffect(()=>{
    async function fetch_user_information() {
      const user = await getUser()
      if(user === null){
        setUser(null)
        toast.error("Failed to get User Information!")
      
      }
      if(user){
        setUser(user)
      }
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
         !user?.in_house ?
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
                <h4>Groceries Table</h4>
              </div>

              {/* Buttons */}
              <div className="w-full md:w-auto flex justify-center md:justify-end items-center gap-4 md:gap-4">
                <AddGroceries />
                <Button variant="outline" size={"lg"}>Split Groceries</Button>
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