"use client"

import { Button } from "@/components/ui/button"
import {InitalActionState, Invitation} from "@/lib/types"
import axios from "axios"
import { useActionState, useEffect, useState } from "react"
import { acceptPendingInvitation, rejectRequest } from "../../actions/home_action"
import { toast } from "sonner"
import {  Check, CircleX, Clock } from "lucide-react"


const PendingRequest = () => {
  const [requests,setRequests] = useState<Invitation [] | null>()
  const [acceptstate,acceptInvitationState] = useActionState(acceptPendingInvitation,InitalActionState)
  const [rejectstate,rejectInvitationState] = useActionState(rejectRequest,InitalActionState)

  useEffect(()=>{

    async function fetch_request(){
       const requests = await (await axios.get("/api/getRequests")).data
       console.log("Invitation Data",requests)
       if (requests.length === 0) {
        setRequests(null)
        return
      }
       setRequests(requests)
      
    }
    fetch_request()

  },[]) 

  useEffect(() => {
    if (acceptstate?.success === false) toast.error(acceptstate?.error)
    if (acceptstate?.success !== false) {
      toast.success("Request Accept. Moving the user inside the house!")
    }
  }, [acceptstate])

  useEffect(()=>{
    if(rejectstate?.success === false) toast.error(rejectstate?.error)
    if (rejectstate?.success !== false) {
      toast.success("Request Rejected!")
    }
  },[rejectstate])

  return (
    <div className="w-full flex flex-col gap-6 mt-6">
      {requests && requests.length > 0 ? (
        <>
          <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
            You have Penidng Request Left          
          </h2>

          <div className="flex flex-col gap-4">
            {requests.map((req, index) => (
              <div
                key={index}
                className="w-full border border-border rounded-xl p-4 md:p-6 shadow-sm bg-card hover:shadow-md transition-all"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  {/* Request Info */}
                  <div className="flex flex-col gap-1">
                    <p className="text-sm w-full md:w-72 md:text-md font-light text-primary/70">
                      <span className="font-bold text-primary">{req.sender?.name}</span> wants to join your house
                    </p>

                    <p className="text-xs dark:text-white flex items-center gap-1">
                      <Clock className="w-4 h-4 dark:text-white" />
                      Sent on:{" "}
                      {req.createdAt
                        ? new Date(req.createdAt).toLocaleDateString("en-US", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })
                        : "Unknown"}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex w-full flex-row gap-10 md:gap-3 justify-center items-center">
                    <form action={acceptInvitationState}>
                      <input defaultValue={req.house_id} name="house_id" hidden />
                      <input defaultValue={req.reciver_id} name="reciver_id" hidden />
                      <input defaultValue={req.sender_id} name="sender_id" hidden />
                      <input defaultValue={req.id} name="id" hidden />
                      <Button
                        size="sm"
                        className="flex items-center gap-2 cursor-pointer bg-green-600 hover:bg-green-700 dark:text-white"
                      >
                        <Check className="w-4 h-4" /> Accept
                      </Button>
                    </form>

                    <form action={rejectInvitationState}>
                      <input defaultValue={req.id} name="id" hidden />
                      <Button
                        size="sm"
                        
                        className="flex items-center gap-2 cursor-pointer bg-red-700 hover:bg-red-800 dark:text-white"
                      >
                        <CircleX className="w-4 h-4" /> Reject
                      </Button>
                    </form>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        null
      )}
    </div>
  )
}

export default PendingRequest