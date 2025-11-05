"use client"

import { getUserRole } from "@/app/(not_authenticated)/session"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Edit, Trash2 } from "lucide-react"
import { useEffect, useState } from "react"

const table_items = [
  { id: 1, shoop_name: "Nepal",created:"1/1/2025", bought_by: "User 1", amount: 76 },
  { id: 2, shoop_name: "Kathmandu",created:"1", bought_by: "User 4", amount: 35 },
  { id: 3, shoop_name: "Bhaktapur",created:"1", bought_by: "User 10", amount: 119 },
  { id: 4, shoop_name: "Lalitpur",created:"1", bought_by: "User 2", amount: 54 },
  { id: 5, shoop_name: "Pokhara",created:"1", bought_by: "User 7", amount: 88 },
  { id: 6, shoop_name: "Butwal",created:"1", bought_by: "User 3", amount: 47 },
  { id: 7, shoop_name: "Chitwan",created:"1", bought_by: "User 8", amount: 132 },
  { id: 8, shoop_name: "Biratnagar",created:"1", bought_by: "User 5", amount: 64 },
  { id: 9, shoop_name: "Dharan",created:"1", bought_by: "User 9", amount: 103 },
  { id: 10, shoop_name: "Janakpur", created:"1",bought_by: "User 6", amount: 72 },
  { id: 11, shoop_name: "Hetauda",created:"1", bought_by: "User 11", amount: 95 },
  { id: 12, shoop_name: "Itahari",created:"1", bought_by: "User 12", amount: 81 },
  { id: 13, shoop_name: "Dhangadhi",created:"1", bought_by: "User 13", amount: 109 },
]

const GroceryTable = () => {

  const [role,setRole] = useState<string|null>("")
  const [loading,setLoading] = useState<boolean>(true)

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
    console.log(role)
  },[loading,role])


  return (
    <section className="w-full overflow-x-auto p-0  md:p-20">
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
          <TableCaption className="py-5">Groceries from DATE</TableCaption>

          {/* Table Header */}
          <TableHeader className="bg-primary/5 rounded-2xl">
            <TableRow className="">
              <TableHead className="hidden md:flex items-center text-right py-10">Grocery ID</TableHead>
              <TableHead>Bought By</TableHead>
              <TableHead>Shop Name</TableHead>
              <TableHead className=" hidden md:flex font-medium pt-2">Date</TableHead>
            
              <TableHead >Amount</TableHead>
              {
                role == "ADMIN" ? <TableHead className="md:w-[150px] md:pl-5">Actions</TableHead> : null
              }
          
            </TableRow>
          </TableHeader>

          {/* Table Body */}
          <TableBody className="">
            {table_items.map((item) => (
              
              <TableRow  key={item.id}>
                <TableCell className=" hidden md:flex font-medium py-7 text-right">{item.id}</TableCell>
                  <TableCell className="text-center pl-8 ">
                  <div className="w-5 h-5 md:w-8 md:h-8 bg-red-500 rounded-full">

                  </div>
                </TableCell>
                <TableCell>{item.shoop_name}</TableCell>
                  <TableCell className=" hidden md:flex font-medium py-2">{item.created}</TableCell>
                <TableCell >${item.amount}</TableCell>
                {
                  role == "ADMIN" ? <TableCell className="flex space-x-2">
                    <Button variant={"ghost"}><Edit/></Button>
                    <Button variant={"destructive"}><Trash2/></Button>
                    </TableCell> : null
                }
              </TableRow>
            ))}

          
          </TableBody>
        </Table>
      }
    </section>
  )
}

export default GroceryTable
