"use client"

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
  DialogDescription,
} from "@/components/ui/dialog"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Edit } from "lucide-react"
import { useActionState, useEffect, useState } from "react"
import { InitalActionState, UserModel } from "@/lib/types"
import axios from "axios"
import { updateUserProfile } from "../../actions/profile_action"
import { toast } from "sonner"
import Image from "next/image"

export default function EditProfileDialog() {
  const [user,setUser] = useState<UserModel | null>(null)
  
  useEffect(()=>{
    async function fetch_uesr(){
      const res = (await axios.get("/api/getUserProfile")).data
      if(!res){
        setUser(null)
        return
      }
      setUser(res)
    }
    fetch_uesr()
  },[])

  const [state,updateUserAction] = useActionState(updateUserProfile,InitalActionState)

    useEffect(() => {
      if (state.success === null || state.success === undefined) return;
  
      if (state.success === false) {
        toast.error(state.error || "Failed to Update the Profile");
      }
  
      if (state.success === true) {
        toast.success("Updated the Profile!");
      }
    }, [state]);
  return (
    <section>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" className="flex items-center gap-2">
            <Edit className="text-primary" />
            Edit Profile
          </Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Want to change how you appear?</DialogTitle>
            <DialogDescription>
              Update your information and click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>

          <form action={updateUserAction}>
            <div className="grid gap-6">

              {/* PROFILE PICTURE */}
              <div className="grid gap-2">
                <Label htmlFor="profile_picture">Profile Picture</Label>

                <div className="flex items-center gap-6">
                  {/* preview */}
                  {
                   user && user?.pfp !== null ? 
                  <div className="w-20 h-16 rounded-full overflow-hidden border">
                    <Image
                    quality={100}
                      src={user?.pfp || ""}
                      alt="Your avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                    :
                  <div className="w-20 h-16 rounded-full overflow-hidden border">
                    <Image
                    quality={100}
                      src="https://avatars.githubusercontent.com/u/9919?s=200&v=4"
                      alt="Your avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  }

                  {/* file input */}
                  <Input
                    type="file"
                    name="profile"
                    id="profile_picture"
                    className="cursor-pointer"
                  />
                </div>
              </div>

              {/* USERNAME */}
              <div className="grid gap-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  defaultValue={user?.name}
                  id="username"
                  name="username"
                  type="text"
                  placeholder="Enter your username"
                />
              </div>

              {/* EMAIL */}
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  defaultValue={user?.email}
                  id="email"
                  name="email"
                  type="text"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* FOOTER BUTTONS */}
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
  )
}
