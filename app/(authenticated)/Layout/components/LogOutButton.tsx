"use client"





import { LogoutUser } from "@/app/(not_authenticated)/action/action"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import { useActionState } from "react"
import { toast } from "sonner"

const LogOutButton = () => {
  const [state,logout_action] = useActionState(LogoutUser,undefined)
    if(state){
    toast.success("Logout out!");

  }
  return (
    <section>
      <form action={logout_action}>
        <Button type="submit" variant={"destructive"} className="text-red-600 hover:text-red-800 cursor-pointer"><LogOut/></Button>
      </form>

    </section>
  )
}

export default LogOutButton