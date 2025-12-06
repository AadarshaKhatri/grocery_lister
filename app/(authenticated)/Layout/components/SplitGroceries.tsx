"use client"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useActionState, useEffect, useState } from "react"
import { InitalActionState } from "@/lib/types"
import { toast } from "sonner"
import {getUserRole } from "@/app/(not_authenticated)/session"
import { createReceipt } from "../../actions/splitter_action"


const SplitGroceries = () => {
  const [selectedRole,setSelectedRole] = useState<string>("") 
  const [state,createReceiptAction] = useActionState(createReceipt,InitalActionState)

  useEffect(()=>{
    async function fetch_user_role(){
      const role = await getUserRole()
      if(!role){
        setSelectedRole("")
        return
      }
      setSelectedRole(role.role)
    }
    fetch_user_role()
  })

  useEffect(()=>{
    if (state.success ===undefined || state.success === null) return

    if (state.success === false){
      toast.error(state.error)
    }
    else if (state.success === true) {
      toast.success("Hit..")
    }
  },[state])
  return (
  <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" size={"lg"}>Split Groceries</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[400px]">
            {selectedRole === "ADMIN" ? (
              <DialogHeader>
                <DialogTitle>Confirm Grocery Split?</DialogTitle>
                <DialogDescription asChild>
                  <div className="text-sm space-y-2">
                    Are you sure you want to split the groceries?
                    <br />
                    <strong>This action will:</strong>
                    <div className="ml-4 mt-2">
                      <ol className="list-decimal list-inside ml-4 space-y-1">
                        <li>Generate a new receipt showing each member&apos;s share.</li>
                        <li>Archive all completed groceries.</li>
                        <li>Remove completed items from the current grocery list.</li>
                      </ol>
                    </div>
                    <strong className="pt-2">Note:</strong> This action <u>cannot be undone</u>. Make sure all items and amounts are correct before proceeding.
                  </div>
                </DialogDescription>
              </DialogHeader>
            ) : (
              <DialogHeader>
                <DialogTitle>Only Admins Can Perform Split</DialogTitle>
                <DialogDescription asChild>
                  <div className="text-sm space-y-2">
                    By splitting the groceries, the following will happen:
                    <br />
                    <strong>This action will:</strong>
                    <div className="ml-4 mt-2">
                      <ol className="list-decimal list-inside space-y-1">
                        <li>A new receipt will be generated showing each member&apos;s share of the total.</li>
                        <li>All groceries marked as completed will be archived for future reference.</li>
                        <li>Completed groceries will be removed from the current grocery list, leaving only pending items.</li>
                      </ol>
                    </div>
                    <br />
                    <strong>Note:</strong> This action <u>cannot be undone</u>. Once you confirm, the current grocery state and receipt will be final. Make sure all items and amounts are correct before proceeding.
                  </div>
                </DialogDescription>
              </DialogHeader>
            )}


              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">
                    Close
                  </Button>
                </DialogClose>
                {
                  selectedRole === "ADMIN" ?
                  <form action={createReceiptAction}> 
                  <Button variant={"secondary"}>
                    Confirm
                  </Button>
                </form>
                      :
                      null      
                }
              </DialogFooter>
            </DialogContent>
    </Dialog>
  )
}

export default SplitGroceries