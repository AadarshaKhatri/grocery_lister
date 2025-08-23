"use client"

import { TooltipProvider } from "@/components/ui/tooltip"
import { Tooltip, TooltipContent, TooltipTrigger } from "@radix-ui/react-tooltip"
import { BookDashed, History, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect } from "react"
import LogOutButton from "./LogOutButton"

const NavSlides = () => {
  const path = usePathname()
  // useEffect(()=>{
  //   const user = getUser()
  // },[])
  // console.log(user)
  console.log(path)

  const NAVLINKS = [

    {icon:BookDashed,label:"DashBoard",link:"/dashboard"},
    {icon:History,label:"History",link:"/history"},
    {icon:User,label:"Profile",link:"/profie"}

  ]
  return (
    <section className="w-full">
      <div className="w-full flex flex-row justify-evenly">

        <div className="w-3/4 flex flex-row justify-evenly md:gap-x-10">
          {
            NAVLINKS.map(({icon:Icon,label,link},index) => {
              return(
                <TooltipProvider key={index}>
                  <Tooltip>
                    <TooltipTrigger>
                      <Link href={link}
                      className={`rounded-lg hover:bg-secondary ${path===link ? "text-primary" : "text-white/40"}`}
                      >
                        <Icon className="w-5 h-5"/>
                      </Link>
                      </TooltipTrigger>
                   
                    <TooltipContent className="hidden md:flex">
                      <p className="text-xs md:mb-2 text-secondary">{label}</p>
                    </TooltipContent>
              </Tooltip>
              </TooltipProvider>
              )
            })
          }
        </div>
        
        <div className="w-1/4 flex md:hidden">
          <LogOutButton/>
        </div>
      </div>

    </section>
  )
}

export default NavSlides