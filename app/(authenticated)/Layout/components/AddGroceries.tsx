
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
import { useState } from "react"


const AddGroceries = () => {
  const [selectedStore,setSelectedStore] = useState<string>("")
  return (
  <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="default">Add Groceries</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Bought Something? Create the entry over here</DialogTitle>
            <DialogDescription>
              Once you have filled out every detial. Click create when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="shop">Select Store</Label>
                <Select onValueChange={(value)=>{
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
                      <SelectItem value="Others">Others...</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <Input type="hidden" name="shop" value={selectedStore}/>n  
            </div>
            <div className="grid gap-3">
              <Label htmlFor="amount">Amount</Label>
              <Input type="text" id="amount" name="amount" placeholder="eg: 40"/>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

export default AddGroceries