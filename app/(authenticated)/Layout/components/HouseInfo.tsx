"use client"

import { useEffect, useState } from "react"
import { getUserRole } from "@/app/(not_authenticated)/session"
import PendingRequest from "./PendingRequest"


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
      <div className="w-full flex flex-col md:flex-row justify-end items-center gap-2 "> 
          <div className=" order-2 md:order-1 w-full">
            <h1 className="text-sm md:text-9xl w-full">Splitter UI</h1>
          </div>
          {
            userRole === "ADMIN" &&
              <div className="order-1 md:order-2 flex flex-col w-full max-h-[400px] md:w-3/4 overflow-y-auto scrollbar-hide">
                <PendingRequest/>
            </div>
          }
      </div>
      </section>
  )
}

export default HouseInfo