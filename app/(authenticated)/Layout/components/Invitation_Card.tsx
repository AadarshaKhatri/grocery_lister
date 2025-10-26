"use client"

import { Button } from "@/components/ui/button"
import {InitalActionState, Invitation} from "@/lib/types"
import axios from "axios"
import { useActionState, useEffect, useState } from "react"
import { acceptInvitation } from "../../actions/home_action"
import { toast } from "sonner"


const InvitationCard = () => {

  const [invitation,setInv] = useState<Invitation [] | null>()
  const [state,acceptInvitationState] = useActionState(acceptInvitation,InitalActionState)

  useEffect(()=>{

    async function fetch_invitation(){
       const invitation = await (await axios.get("/api/getInvitations")).data
       console.log("Invitation Data",invitation)
       if (invitation.data.length === 0) {
        setInv(null)
        return
      }
       setInv(invitation.data)
      
    }
    fetch_invitation()

  },[]) 

  useEffect(() => {
    if (state?.success === false) toast.error(state?.error)
    if (state?.success === true) toast.success("Moving you inside the house")
  }, [state])

  return (
        <div>
          {invitation && invitation.length > 0 ? (
            invitation.map((inv, index) => (
              <div key={index} className="w-full flex flex-col justify-center items-center gap-2">
                <div className="w-full border-b-2 flex justify-between items-center p-5 md:p-8">
                  <div className="flex flex-col gap-2">
                    <p className="text-sm md:text-md m:w-60 md:w-max">{inv.house?.name}</p>
                    <p className="ml-5 text-sm text-secondary m:w-60 md:w-max">Admin: {inv.sender?.name}</p>
                  </div>
                  <form action={acceptInvitationState}>
                    <input defaultValue={inv.house_id} name="house_id" hidden />
                    <input defaultValue={inv.reciver_id} name="user_id" hidden />
                    <input defaultValue={inv.id} name="id" id="id" hidden/>
                    <Button size="sm">Accept</Button>
                  </form>
                </div>
              </div>
            ))
          ) : (
            <div className="w-full flex flex-col justify-center items-center gap-2">
              <div className="w-full border-b-2 flex justify-between items-center p-5 md:p-8">
                <p className="text-sm md:text-md">You don&apos;t have any invitations</p>
                <Button size="sm" className="hidden">
                  Accept
                </Button>
              </div>
            </div>
          )}
        </div>

    )
}

export default InvitationCard