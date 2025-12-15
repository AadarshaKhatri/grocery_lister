"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useActionState, useEffect } from "react"
import { RegisterUser } from "@/app/(not_authenticated)/action/action"
import {  InitalActionState } from "@/lib/types"
import { toast } from "sonner"
import { redirect } from "next/navigation"
import { Checkbox } from "@/components/ui/checkbox"
import Image from "next/image"


export function RegisterForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const [state,register_action] = useActionState(RegisterUser,InitalActionState)

  useEffect(()=>{
    if(state){
      if (state?.error) toast.error(state?.error)
      if(!state?.error && state.success) toast.success(state?.message)
    }
    if(state.success == true){
        redirect("/dashboard")
    }
  }, [state])
  return (
    <div className={cn(" w-full flex flex-col gap-6", className)} {...props}>
      <Card className="border-primary-10 border-2 overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
            <div className="bg-muted relative hidden md:block">
            <div className="w-full h-full">
              <Image
              src={"/form.png"}
              alt="Form Image"
              fill
              quality={100}
              className="w-full h-full object-cover"
              />
            </div>
          </div>
          <form action={register_action} className="p-6 md:p-8">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col items-center text-center">
                <h1 className="text-2xl font-bold">Welcome</h1>
                <p className="text-muted-foreground text-balance">
                  Create an Accoutn to get started!
                </p>
              </div>
              {/* Email */}
              <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  name="email"
                  id="email"
                  type="email"
                  placeholder="youremail@example.com"
                  required
                />
              </div>

              {/* Password */}
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  {/* <a
                    href="#"
                    className="ml-auto text-sm underline-offset-2 hover:underline"
                  >
                    Forgot your password?
                  </a> */}
                </div>
                <Input name="password" id="password" type="password" placeholder="********" required />
              </div>

              {/* Username */}
              <div className="grid gap-3">
                <Label htmlFor="username">Username</Label>
                <Input name="username" id="username" type="text" placeholder="your name" required />
              </div>
              
              {/* CheckBox */}
                   <div className="flex items-center gap-3">
                    <Checkbox name="admin" id="admin" className="border border-gray-400 dark:border-primary/20"/>
                    <Label htmlFor="admin">Register as Admin</Label>
                  </div>
              <Button type="submit" className="w-full cursor-pointer">
                Login
              </Button>
    
              <div className="text-center text-sm">
               Already have an account?{" "}
                <a href="/login" className="underline underline-offset-4">
                  Log in
                </a>
              </div>
            </div>
          </form>
        
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  )
}
