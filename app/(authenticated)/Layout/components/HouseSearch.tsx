"use client"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const HouseSearch = () => {
  return (
    <section className="w-full container mx-auto md:px-6 pb-30">

      <div className="w-full flex flex-col justify-center items-center gap-y-10">

        {/* Message display for the user who don't have a home */}
        <div className="w-full flex flex-col gap-10  items-center justify-center">
          <h1 className="text-5xl md:text-9xl">☹</h1>
          <h2 className="w-full md:w-[600px] text-sm text-center text-primary/30 md:text-md mb-4 px-5">
            Oops! looks like you are not a member of a house. You can either <strong >accept the invitation</strong> or <strong>join the house</strong> to get started.
          </h2>
        </div>

      <Tabs defaultValue="homes" className="w-full flex flex-col  ">
        {/* Tabs header */}
        <TabsList className="bg-primary/0 gap-x-2 flex justify-end items-end">
          <TabsTrigger value="homes" className="">All Homes (99+)</TabsTrigger>
          <TabsTrigger value="invited" className="">Invited (0)</TabsTrigger>
        </TabsList>

        {/* Invited tab content */}
        <TabsContent value="invited" className="w-full pt-5">

          {/* Hosue Options */}
          <div className="w-full flex flex-col justify-center items-center gap-2">

            <div className="w-full border-b-2 flex justify-between items-center p-5 md:p-8">
              <p className="text-sm md:text-md">88 MoonLight Avenue</p>
              <Button size={"sm"}>Accept</Button>
            </div>

            <div className="w-full border-b-2 flex justify-between items-center p-5 md:p-8">
              <p className="text-sm md:text-md"> Avenue</p>
              <Button size={"sm"}>Accept</Button>
          </div>
          </div>
         
        </TabsContent>

        {/* Homes tab content */}
        <TabsContent value="homes" className="w-full pt-5">
          <div className="p-4 ">
            <p className="text-sm text-gray-600">
              You are not part of any homes yet.
            </p>
          </div>
        </TabsContent>
      </Tabs>
      </div>

    </section>
  )
}

export default HouseSearch
