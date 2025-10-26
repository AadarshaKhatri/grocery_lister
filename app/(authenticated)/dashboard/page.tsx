"use client"

import { Button } from "@/components/ui/button"
import GroceryTable from "../Layout/components/GroceryTable"
import LayoutWrapper from "../Layout/LayoutWrapper"
import { useEffect, useState } from "react"
import {  getUser } from "@/app/(not_authenticated)/session"
import HouseSearch from "../Layout/components/HouseSearch"
import InvitationCard from "../Layout/components/Invitation_Card"
import { user_model } from "@/app/generated/prisma"
import { toast } from "sonner"
import HeaderSec from "../Layout/components/HeaderSec"
import HouseInfo from "../Layout/components/HouseInfo"


const Dashboard = () => {

  const [user, setUser] = useState<user_model | null>(null)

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
    }
    fetch_user_information()
  },[])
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

            <div className="pb-10 flex flex-row justify-between items-center">
              <div>
                <h4>Groceries Table</h4>
              </div>
              <Button>Add Groceries</Button>
              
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