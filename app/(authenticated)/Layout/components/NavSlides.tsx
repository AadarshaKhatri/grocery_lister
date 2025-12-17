"use client"

import { TooltipProvider } from "@/components/ui/tooltip"
import { Tooltip, TooltipContent, TooltipTrigger } from "@radix-ui/react-tooltip"
import { BookDashed, History, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import LogOutButton from "./LogOutButton"
import { useEffect, useState } from "react"
import { getUserRole } from "@/app/(not_authenticated)/action"

interface typeofUser {
  role:string,
  in_house:boolean
}
const NavSlides = () => {
  const path = usePathname()
  const [user,setRole] = useState<typeofUser | null>(null)

  useEffect(()=>{
    async function fetch_role(){
      const user = await getUserRole()
      if(!user){
        setRole(null)
        return
      }
      setRole(user)
    }
    fetch_role()
  },[])
  const NAVLINKS = [

    {icon:BookDashed,label:"DashBoard",link:"/dashboard"},
    {icon:History,label:"History",link:"/history"},
    {icon:User,label:"Profile",link:"/profile"}

  ]
  return (
    <section className="w-full">
      <div className="w-full flex flex-row justify-evenly">

        <div className="w-full flex flex-row justify-evenly md:justify-center gap-x-16 md:gap-x-32">
          {
            NAVLINKS.map(({icon:Icon,label,link},index) => {
            
              return(
                <TooltipProvider key={index}>
                  <Tooltip>
                    <TooltipTrigger>
                      <Link href={link}
                      className={`rounded-lg hover:bg-secondary ${path===link ? "text-primary" : "text-primary/40"} ${!user?.in_house ? "pointer-events-none opacity-50" : ""}`}
                      >
                        <Icon className="w-5 h-5"/>
                      </Link>
                      </TooltipTrigger>
                   
                    <TooltipContent className="hidden md:flex">
                      {
                        user && user.in_house ? 
                        <p className="text-xs md:mb-2 dark:text-secondary">{label}</p>
                        :
                        <p className="text-xs md:mb-2 dark:text-secondary">Join a house to access this section</p>
                      }
                    </TooltipContent>
              </Tooltip>
              </TooltipProvider>
              )
            })
          }
        </div>
        
        <div className="flex-1 flex pl-10 md:pl-0 md:hidden">
          <LogOutButton/>
        </div>
      </div>

    </section>
  )
}

export default NavSlides