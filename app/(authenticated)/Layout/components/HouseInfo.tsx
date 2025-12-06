"use client"

import { useEffect, useState } from "react"
import { getUserRole } from "@/app/(not_authenticated)/session"
import PendingRequest from "./PendingRequest"
import SplitterInfo from "./SplitterInfo"
import { Invitation } from "@/lib/types"
import axios from "axios"


const HouseInfo = () => {
  const [userRole,setUserRole] = useState<string>("")
  const [pendingRequests,setPendingRequest] = useState<Invitation[]|null>(null)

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
    useEffect(() => {
    async function fetchRequests() {
      if (userRole !== "ADMIN") return
      const request = await (await axios.get("/api/getRequests")).data
       if (!request || request.length === 0) {
        setPendingRequest(null)
        return
      }
      setPendingRequest(request)
    }
    fetchRequests()
  }, [userRole])
  return (
        <section className="w-full py-10">
          <div className="w-full flex flex-col md:flex-row gap-4 items-start">
              <div className={`order-2 md:order-1 w-full ${userRole === "ADMIN" && pendingRequests && pendingRequests.length > 0 ? "md:w-2/3" : "md:w-full"}`}>
              <SplitterInfo />
              </div>


            {userRole === "ADMIN" && pendingRequests && pendingRequests.length > 0 && (
              <div className="order-1 md:order-2 w-full md:w-[700px] max-h-[400px] overflow-y-auto scrollbar-hide">
                <PendingRequest/>
              </div>
            )}
          </div>
        </section>
  )
}

export default HouseInfo