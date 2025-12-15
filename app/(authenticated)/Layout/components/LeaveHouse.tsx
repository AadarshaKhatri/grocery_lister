import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {  UserModel } from "@/lib/types"
import { InitalActionState } from "@/lib/types"

import axios from "axios"
import { useActionState, useEffect, useState } from "react"
import { house_leave } from "../../actions/profile_action"
import { toast } from "sonner"
import { DoorOpenIcon } from "lucide-react"


const LeaveHouse = () => {
  const [user,setUser] = useState<UserModel|null>(null) 
  const [state,LeaveHouseAction] = useActionState(house_leave,InitalActionState)

  useEffect(()=>{
    async function fetch_user_role(){
      const role = await (await axios.get("/api/getUserProfile")).data
      if(!role){
        setUser(null)
        return
      }
      setUser(role)
    }
    fetch_user_role()
  },[])

  useEffect(()=>{
    if (state.success ===undefined || state.success === null) return

    if (state.success === false){
      toast.error(state.error)
    }
    else if (state.success === true) {
      toast.success(`Leaving the house...`)
    }
  },[state])
  return (
      <Dialog>
        <DialogTrigger asChild>
           <Button size={"sm"} variant={"destructive"} className="text-red-600">Leave House <DoorOpenIcon/></Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[400px]">
              <DialogHeader>
                <DialogTitle>Leave House</DialogTitle>
                  <DialogDescription asChild>
                    <div className="text-sm space-y-2">
                      You’re about to leave {user?.member?.map((house) => house.house?.name)}.
                      This action will permanently remove you from the household and update everyone’s records.
                      <br />
                      <strong>Leaving the house will immediately:</strong>
                      <div className="ml-4 mt-2">
                        <ol className="list-decimal list-inside ml-4 space-y-1">
                          <li>Create a final receipt with each member’s share.</li>
                          <li>Archive all completed grocery items.</li>
                          <li>Clean up the current list by removing completed groceries.</li>
                        </ol>
                      </div>
                      <strong className="pt-2">Warning:</strong> This action <u>cannot be undone</u>.  
                      Double-check all amounts and items before you proceed.
                    </div>
                  </DialogDescription>

              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">
                    Close
                  </Button>
                </DialogClose>
                  <form action={LeaveHouseAction}> 
                    <Input name="id" type="hidden" defaultValue={user?.id}/>
                  <Button type="submit" variant={"secondary"}>
                    Confirm
                  </Button>
                </form>
             
              </DialogFooter>
            </DialogContent>
    </Dialog>
  )
}

export default LeaveHouse