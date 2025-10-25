"use client"

import { getUserRole } from "@/app/(not_authenticated)/session"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useEffect, useState } from "react"
import CreateHome from "./CreateHome"
import InvitationCard from "./Invitation_Card"
import RequestCard from "./RequestCard"

const HouseSearch = () => {
  const [role,setRole] = useState<string>("")

  useEffect(()=>{
    async function fecth_user_role(){
      const user = await getUserRole()
      if(user){
        setRole(user.role)
      }else{
        setRole("")
      }
    }
    fecth_user_role()

  },[role])
  return (
    <section className="w-full container mx-auto md:px-6 pb-30">
      
      {
        role === "ADMIN" ? 
        <div>{role}</div>
        :
        <div>You are not admin</div>
      }
      <div className="w-full flex flex-col justify-center items-center gap-y-10">

        {/* Message display for the user who don't have a home */}
        <div className="w-full flex flex-col gap-10  items-center justify-center">
          <h1 className="text-5xl md:text-9xl">☹</h1>
          {
            role === "ADMIN" ?
          <h2 className="w-full md:w-[600px] text-sm text-center text-primary/30 md:text-md mb-4 px-5">
            Oops! looks like you are a admin. You can either <strong >join the house</strong> or <strong>create one</strong> to get started.
          </h2>
          :
          <h2 className="w-full md:w-[600px] text-sm text-center text-primary/30 md:text-md mb-4 px-5">
            Oops! looks like you are not a member of a house. You can either <strong >accept the invitation</strong> or <strong>join the house</strong> to get started.
          </h2>

          }
        </div>
      
      {
        role === "ADMIN" 
        ?
        (
          <div className="w-full flex flex-col">
            <Tabs defaultValue="join" className="w-full flex flex-col ">
              {/* Tabs header */}
              <TabsList className="bg-primary/0 gap-x-2 flex justify-end items-end">
                <TabsTrigger value="join" className="">All Houses (99)</TabsTrigger>
                <TabsTrigger value="create" className="">Create House</TabsTrigger>
              </TabsList>

              {/* create tab content */}
              <TabsContent value="create" className="w-full pt-5">
                {/* Componenet for creating Home */}
                <CreateHome/>
              </TabsContent>

              {/* join tab content */}
              <TabsContent value="join" className="w-full pt-5">
                <RequestCard/>
              </TabsContent>
            </Tabs>
          </div>
        )
        :
        (
          <Tabs defaultValue="homes" className="w-full flex flex-col ">
            {/* Tabs header */}
            <TabsList className="bg-primary/0 gap-x-2 flex justify-end items-end">
              <TabsTrigger value="homes" className="">All Homes (99+)</TabsTrigger>
              <TabsTrigger value="invited" className="">Invited (0)</TabsTrigger>
            </TabsList>

            {/* Invited tab content */}
            <TabsContent value="invited" className="w-full pt-5">
              <InvitationCard/>
            </TabsContent>

            {/* Homes tab content */}
            <TabsContent value="homes" className="w-full pt-5">
              <RequestCard/>
            </TabsContent>
          </Tabs>
        )
      }
      </div>

    </section>
  )
}

export default HouseSearch
