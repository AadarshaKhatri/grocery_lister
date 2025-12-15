"use client"

import { getUserRole } from "@/app/(not_authenticated)/action"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Groceries } from "@/lib/types"
import axios from "axios"
import { useEffect, useState } from "react"
import UpdateGrocery from "./UpdateGrocery"
import DeleteGrocery from "./DeleteGrocery"



const GroceryTable = () => {

  const [role,setRole] = useState<string|null>("")
  const [loading,setLoading] = useState<boolean>(true)
  const [table_data,setTableData] = useState<Groceries [] | null>()

  useEffect(()=>{
    async function fetch_data(){
      const request = (await ((axios.get("api/getTableData")))).data
      if (!request){
        setTableData(null)
        return
      }
      setTableData(request)
    }
    fetch_data()
  },[])

  useEffect(()=>{
    async function fetchRole() {
      const userRole = await getUserRole()
      if(userRole){
        setRole(userRole.role)
        
      }else{
        setRole(null)
      }
      setLoading(false)
    }
     fetchRole()
  },[loading,role])


  return (
    <section className="w-full overflow-x-auto p-0 pb-20 md:p-10">
      {
        loading == true ? 
       <div className="min-w-full flex-col justify-center items-center table-auto border-separate border-spacing-y-2 animate-pulse">
          {/* Table Caption Skeleton */}
          <div className="h-6 w-1/3 bg-primary/20 rounded mb-5 mx-auto"></div>

          {/* Table Header Skeleton */}
          <div className="flex justify-between bg-primary/10  px-4 py-6 mb-2">
          </div>

  {/* Table Body Skeleton Rows */}
          {[1, 2, 3, 4, 5].map((_, idx) => (
            <div key={idx} className="flex justify-between items-center px-4 py-10 border-b border-primary/20">
              <div className="hidden md:flex h-4 w-10 bg-primary/20 rounded"></div>
              <div className="h-6 w-6 md:w-8 md:h-8 bg-primary/20 rounded-full"></div>
              <div className="h-4 w-32 bg-primary/20 rounded"></div>
              <div className="hidden md:flex h-4 w-24 bg-primary/20 rounded"></div>
              <div className="h-4 w-16 bg-primary/20 rounded"></div>
              <div className="flex space-x-2">
                <div className="h-6 w-6 bg-primary/20 rounded"></div>
                <div className="h-6 w-6 bg-primary/20 rounded"></div>
              </div>
            </div>
          ))}
        </div>

        :
     <Table className="w-full flex-col justify-center items-center table-auto border-separate border-spacing-y-2">
        {table_data && table_data.length > 0 ? (
          <>
            <TableCaption className="py-5">
              Groceries Starting From:{" "}
              {new Date(table_data[0].created_At).toLocaleDateString("en-US", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </TableCaption>

            <TableHeader className="bg-primary/5 rounded-2xl">
              <TableRow>
                <TableHead className="hidden md:flex items-center text-right py-10">Grocery ID</TableHead>
                <TableHead>Bought By</TableHead>
                <TableHead>Shop Name</TableHead>
                <TableHead className="hidden md:flex font-medium pt-2">Date</TableHead>
                <TableHead>Amount</TableHead>
                {role == "ADMIN" && <TableHead className="md:w-[150px] md:pl-5">Actions</TableHead>}
              </TableRow>
            </TableHeader>

            <TableBody>
              {table_data.map((item, index) => (
                <TableRow key={item.id}>
                  <TableCell className="hidden md:flex font-medium py-7 text-right">{index + 1}</TableCell>
                  <TableCell>{item.bought_by?.name}</TableCell>
                  <TableCell>{item.shop_name}</TableCell>
                  <TableCell className="hidden md:flex font-medium py-2">
                    {item.created_At ? new Date(item.created_At).toLocaleDateString("en-US",{
                      day:"numeric",
                      month:"short",
                      year:"2-digit"
                    }) : "Unknown"}
                  </TableCell>
                  <TableCell>${item.price}</TableCell>
                  {role == "ADMIN" && (
                    <TableCell className="flex space-x-2">
                      <UpdateGrocery grocery_id={item.id} />
                      <DeleteGrocery grocery_id={item.id} />
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </>
        ) : (
          <TableBody>
            <TableRow className="hover:bg-background">
              <TableCell>
              <section className="w-full flex justify-center items-center py-20">
                <h2 className="text-3xl md:text-5xl font-medium text-center text-primary">
                  No Groceries are available!
                </h2>
              </section>
            </TableCell>
            </TableRow>
          </TableBody>
        )}
        </Table>

      }
    </section>
  )
}

export default GroceryTable
