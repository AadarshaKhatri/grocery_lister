import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";

import { Edit } from "lucide-react";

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
import { useActionState, useEffect, useState } from "react";
import axios from "axios";
import { Groceries, HomeMember, InitalActionState } from "@/lib/types";
import { updateGrocery } from "../../actions/grocery_action";
import { toast } from "sonner";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select";

interface UpdateGroceryProps {
  grocery_id: string;
}

const UpdateGrocery: React.FC<UpdateGroceryProps> = ({ grocery_id }) => {
  const [groc, setGrocery] = useState<Groceries | null>();
  const [state, updateGroceryAction] = useActionState(
    updateGrocery,
    InitalActionState
  );
  const [selectedStore, setSelectedStore] = useState<string>("");
  const [selectedMember, setSelectedMember] = useState<string>("");
  const [house_members, setHouseMembers] = useState<HomeMember[] | null>();

  useEffect(() => {
    async function fetch_Grocery() {
      const request = (await axios.get(`api/getGrocery/${grocery_id}`)).data;
      if (!request) {
        setGrocery(null);
        return;
      }
      setGrocery(request);
    }
    fetch_Grocery();
  }, [grocery_id]);

  useEffect(() => {
    async function fetch_house_Members() {
      const request = (await axios.get("/api/getHouseMembers")).data;
      if (!request) {
        setHouseMembers(null);
        return;
      }
      setHouseMembers(request);
    }
    fetch_house_Members();
  }, []);

  useEffect(() => {
    if (state.success === null || state.success === undefined) return;

    if (state.success === false) {
      toast.error(state.error || "Failed to Update the Grocery");
    }

    if (state.success === true) {
      toast.success("Updated the Grocery!");
    }
  }, [state]);

  useEffect(() => {
    if (!groc) return 
    setSelectedStore(groc.shop_name);

  }, [groc]);

  useEffect(() => {
  if (groc && house_members && groc.bought_by?.name) {
    setSelectedMember(String(groc.bought_by.name));
  }
}, [groc, house_members]);

  return (
    <section>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="destructive">
            <Edit className="text-white hover:text-grey-600" />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              Miss-entered Something? Update the entry over here
            </DialogTitle>
            <DialogDescription>
              Once you have filled out every detial. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          {/* Form for user */}
          <form action={updateGroceryAction}>
            <div className="grid gap-4">
              <div className="grid gap-3">
                <Input
                  defaultValue={groc?.id}
                  type="hidden"
                  name="groceries_id"
                />
                {/* House Members*/}

                <Label htmlFor="bought_by">Bought By</Label>
                <Select value={selectedMember} onValueChange={(value)=>{
                  setSelectedMember(value)
                }}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select member" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>House Members</SelectLabel>
                      { house_members && house_members.map((house_member, index) => (
                        <SelectItem key={index} value={String(house_member.member?.name)}>
                          {house_member.member?.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                  </Select>

                  <Input
                    type="hidden"
                    id="bought_by"
                    name="bought_by"
                    value={selectedMember}
                  />

                <Label htmlFor="shop"> Store</Label>
                <Select
                  value={selectedStore}
                  onValueChange={(value) => {
                    setSelectedStore(value);
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Eg; Woolworhts" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Shops</SelectLabel>
                      <SelectItem value="Lumbini Gorceries">
                        Lumbini Groceries
                      </SelectItem>
                      <SelectItem value="Haat Bazar">Haat Bazzar</SelectItem>
                      <SelectItem value="Woolworths">Woolies</SelectItem>
                      <SelectItem value="Coles">Coles</SelectItem>
                       <SelectItem value="Desi Bazar">Desi Bazzar</SelectItem>
                      <SelectItem value="Kmart">Kmart</SelectItem>
                      <SelectItem value="Others">Others...</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <Input
                  type="hidden"
                  id="shop"
                  name="shop"
                  value={selectedStore}
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="amount">Amount</Label>
                <Input
                  defaultValue={groc?.price}
                  type="text"
                  id="amount"
                  name="amount"
                  placeholder="eg: 40"
                />
              </div>
            </div>
            <DialogFooter className="pt-5">
              <DialogClose asChild>
                <Button type="reset" variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default UpdateGrocery;
