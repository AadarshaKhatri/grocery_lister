
"use client"
import { Tabs } from "@radix-ui/react-tabs"
import LayoutWrapper from "../Layout/LayoutWrapper"
import { TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ListGroceries from "../Layout/components/ListGroceries"
import ListReceitps from "../Layout/components/ListReceitps"

const History = () => {
  
  return (
    <LayoutWrapper>
      <section className="w-full">
        <div className=" flex flex-row justify-center items-center gap-4">
               <Tabs defaultValue="groceries" className="w-full flex flex-col ">
                  {/* Tabs header */}
                  <TabsList className=" bg-primary/0 gap-x-2 flex flex-row justify-center items-center">
                    <TabsTrigger value="groceries" className="p-4 border-0">Groceries</TabsTrigger>
                    <TabsTrigger value="receipts" className="p-4">Receipts</TabsTrigger>
                  </TabsList>
    
                  {/* create tab content */}
                  <TabsContent value="groceries" className="w-full pt-5">
                    {/* Componenet for creating Home */}
                    <ListGroceries/>
                  </TabsContent>
    
                  {/* join tab content */}
                  <TabsContent value="receipts" className="w-full pt-5">
                    <ListReceitps/>
                  </TabsContent>
                </Tabs>

        </div>
      </section>
    </LayoutWrapper>
  )
}

export default History