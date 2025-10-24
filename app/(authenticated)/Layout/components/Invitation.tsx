"use client"

import { Button } from "@/components/ui/button"
import {Invitation as InvitationType } from "@/lib/types"
import axios from "axios"
import { useEffect, useState } from "react"


const Invitation = () => {

  const [invitation,setInv] = useState<InvitationType>()
  useEffect(()=>{
    async function fetch_invitation(){
       const invitation : InvitationType = await (await axios.get("/api/getInvitations")).data
       console.log(invitation)
       if (!invitation) console.log("There is no invitation right now ")
       setInv(invitation)
    }
    fetch_invitation()

  },[])
  return (
    <div>
      {
        invitation !== null ? 
        <div>
          <div className="w-full flex flex-col justify-center items-center gap-2">
                <div className="w-full border-b-2 flex justify-between items-center p-5 md:p-8">
                  <p className="text-sm md:text-md">{invitation?.house?.name}</p>
                  <Button size={"sm"}>Accept</Button>
                </div>
              </div>
          </div>
        :
        <p>No Invitation Exists</p>
      }
    </div>
  )
}

export default Invitation