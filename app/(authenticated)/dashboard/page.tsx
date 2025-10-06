"use client"

import { Button } from "@/components/ui/button"
import GroceryTable from "../Layout/components/GroceryTable"
import LayoutWrapper from "../Layout/LayoutWrapper"
import { HouseIcon } from "lucide-react"
import { useEffect, useState } from "react"
import {  getUserRole } from "@/app/(not_authenticated)/session"
import { toast } from "sonner"
import HouseSearch from "../Layout/components/HouseSearch"


const Dashboard = () => {

  const [userRole, setUserRole] = useState<string>("")
  const [InsideHouse,setInsideHouse] = useState<boolean|null>()

  useEffect(()=>{
    async function getRole() {
      const user = await getUserRole()
      if(user){
        setUserRole(user.role)
        setInsideHouse(user.in_house)
      }else{
        setUserRole("")
        setInsideHouse(false)
        toast.error("No role found for user!")
      }
    }
    getRole()
  },[userRole])
  return (
    <LayoutWrapper>
      {
         !InsideHouse ?
        (
        <HouseSearch/>
        )
        :
        (
          <div>
            <div className="flex gap-2">
              <HouseIcon className="w-5 h-5"/>
              <p>{userRole || "No role"}</p>
            </div>
            <div className="w-full">
              <h1 className="text-sm md:text-9xl py-20">Splitter UI</h1>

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