"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useActionState, useEffect } from "react"
import { LoginUser } from "@/app/(not_authenticated)/action/action"
import { InitalActionState } from "@/lib/types"
import { toast } from "sonner"
import Image from "next/image"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const [state,login_action] = useActionState(LoginUser,InitalActionState)

  useEffect(()=>{
    
      if(state?.success == false){
        toast.error(state?.error) 
      } 
      if (state?.success == true) {
        toast.success("Logging you in....")
      }
  },[state])
  return (
    <div className={cn("w-full flex flex-col gap-6", className)} {...props}>
      <Card className="border-primary/10 border-2 overflow-hidden p-0 ">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form action={login_action} className="p-6 md:p-8">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col items-center text-center">
                <h1 className="text-2xl font-bold">Welcome back</h1>
                <p className="text-muted-foreground text-balance">
                  Login to your account
                </p>
              </div>
              <div className="grid gap-3">
                <Label htmlFor="username">Username</Label>
                <Input
                  name="username"
                  id="username"
                  type="username"
                  placeholder="your username"
                  required
                />
              </div>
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
              <Button type="submit" className="w-full cursor-pointer">
                Login
              </Button>
    
              <div className="text-center text-sm">
                Don&apos;t have an account?{" "}
                <a href="/register" className="underline underline-offset-4">
                  Sign up
                </a>
              </div>
            </div>
          </form>
          <div className="bg-muted relative hidden md:block">
          <div className="w-full h-full">
                        <Image
                        src={"/form.png"}
                        fill
                        alt="Form Image"
                        quality={100}
                        className="w-full h-full object-cover cursor-not-allowed"
                        />
                      </div>
          </div>
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  )
}
