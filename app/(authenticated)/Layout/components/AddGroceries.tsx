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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useActionState, useEffect, useState } from "react"
import { createGrocery } from "../../actions/grocery_action"
import { InitalActionState } from "@/lib/types"
import { toast } from "sonner"
import { getUserHouseID } from "@/app/(not_authenticated)/action"


const AddGroceries = () => {
  const [selectedStore,setSelectedStore] = useState<string>("") 
  const [state,createGroceryState] = useActionState(createGrocery,InitalActionState)
  const [house_id,setHouseId] = useState<string>("")

  useEffect(()=>{
    async function fetch_house_id(){
      const id = await getUserHouseID()
      if(!id){
        setHouseId("")
        return
      }
      setHouseId(id)
    }
    fetch_house_id()
  })
  useEffect(()=>{
    if (state.success ===undefined || state.success === null) return

    if (state.success === false){
      toast.error(state.error)
    }
    else if (state.success === true) {
      toast.success("Grocery Created! Updating Table.... ")
    }
  },[state])
  return (
  <Dialog >
        <DialogTrigger asChild>
          <Button variant="default">Add Groceries</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] bg-blend-color-burn">
          <DialogHeader>
            <DialogTitle>Bought Something? Create the entry over here</DialogTitle>
            <DialogDescription>
              Once you have filled out every detial. Click create when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          {/* Form for user */}
              <form action={createGroceryState}>
                <div className="grid gap-4">
                  <div className="grid gap-3">
                    <Input type="hidden" defaultValue={house_id} name="house_id"/>
                    <Label htmlFor="shop">Select Store</Label>
                      <Select value={selectedStore} onValueChange={(value)=>{
                        setSelectedStore(value)
                      }}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Eg; Woolworhts" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel  >Shops</SelectLabel>
                            <SelectItem value="Lumbini Gorceries">Lumbini Groceries</SelectItem>
                            <SelectItem value="Haat Bazar">Haat Bazzar</SelectItem>
                            <SelectItem value="Woolworths">Woolies</SelectItem>
                            <SelectItem value="Coles">Coles</SelectItem>
                            <SelectItem value="Desi Bazar">Desi Bazzar</SelectItem>
                            <SelectItem value="Kmart">Kmart</SelectItem>
                            <SelectItem value="Others">Others...</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <Input type="hidden" id="shop" name="shop" value={selectedStore}/>
                  </div>
                  <div className="grid gap-3">
                    <Label htmlFor="amount">Amount</Label>
                    <Input type="text" id="amount" name="amount" placeholder="eg: 40"/>
                  </div>
                </div>
                <DialogFooter className="pt-5">
                  <DialogClose asChild>
                    <Button type="reset" variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button type="submit">Save changes</Button>
                </DialogFooter>
            </form>
        </DialogContent>
    </Dialog>
  )
}

export default AddGroceries