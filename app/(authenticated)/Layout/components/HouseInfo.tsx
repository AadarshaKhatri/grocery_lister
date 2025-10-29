"use client"

import { useEffect, useState } from "react"
import InvitationCard from "./Invitation_Card"
import { getUserRole } from "@/app/(not_authenticated)/session"


const HouseInfo = () => {
  const [userRole,setUserRole] = useState<string>("")
  useEffect(()=>{
    async function fetch_userrole(){
      const role = await getUserRole()
      if(!role){
        setUserRole("")
        return
      }
      setUserRole(role.role)
    }
    fetch_userrole()
  },[])
  return (
    <section className="w-full">
      <div className="w-full flex flex-col md:flex-row justify-between items-center gap-2 md:h-80"> 
          <div className=" order-2 md:order-1 w-full">
            <h1 className="text-sm md:text-9xl py-20">Splitter UI</h1>
          </div>
          {
            userRole === "ADMIN" ? 
              <div className="order-1 md:order-2 flex flex-col w-full md:w-1/2 overflow-y-auto scrollbar-hide">
                <p>You have pending request from user over here</p>
                <InvitationCard/>
            </div>
            : 
            <div className="order-1">I displayed this message to check</div>
          }
      </div>
      </section>
  )
}

export default HouseInfo