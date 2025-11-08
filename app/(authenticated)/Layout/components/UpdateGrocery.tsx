import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@radix-ui/react-label"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@radix-ui/react-select"
import { Edit } from "lucide-react"

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

interface UpdateGroceryProps{
  grocery_id: string
}


const UpdateGrocery : React.FC<UpdateGroceryProps> = ({grocery_id}) => {
  console.log(grocery_id)
  return (
    <section>
      
  <Dialog>
        <DialogTrigger asChild>
           <Button variant="destructive" >
          <Edit className="text-white hover:text-grey-600" />
        </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Bought Something? Create the entry over here</DialogTitle>
            <DialogDescription>
              Once you have filled out every detial. Click create when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          {/* Form for user */}
              <form >
                <div className="grid gap-4">
                  <div className="grid gap-3">
                    <Input type="hidden"  name="house_id"/>

                    <Label htmlFor="shop">Select Store</Label>
                      <Select>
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
                            <SelectItem value="Kmart">Kmart</SelectItem>
                            <SelectItem value="Others">Others...</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <Input type="hidden" id="shop" name="shop"/>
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
    </section>
  )
}

export default UpdateGrocery