"use client"

import { getUserRole } from "@/app/(not_authenticated)/session"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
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

  useEffect(()=>{
    async function fetchRole() {
      const userRole = await getUserRole()
      if(userRole){
        setRole(userRole)
      }else{
        setRole(null)
      }
    }
     fetchRole()
    console.log(role)
  },[role])


  return (
    <section className="w-full overflow-x-auto">
        <div>Role: {`${role}`}</div>
      <Table className="min-w-full table-auto border-separate border-spacing-y-2">
        <TableCaption className="py-5">Groceries from DATE</TableCaption>

        {/* Table Header */}
        <TableHeader className="bg-primary/10 rounded-2xl">
          <TableRow>
            <TableHead className="hidden md:flex items-center">Grocery ID</TableHead>
            <TableHead>Shop Name</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Bought By</TableHead>
            <TableHead className="text-right">Amount</TableHead>
        
          </TableRow>
        </TableHeader>

        {/* Table Body */}
        <TableBody>
          {table_items.map((item) => (
            <TableRow key={item.id}>
              <TableCell className=" hidden md:flex font-medium py-2">{item.id}</TableCell>
              <TableCell>{item.shoop_name}</TableCell>
                <TableCell>{item.created}</TableCell>
              <TableCell className="text-center pl-8 ">
                <div className="w-8 h-8 bg-red-500 rounded-full">

                </div>
              </TableCell>
              <TableCell className="text-right">${item.amount}</TableCell>
            </TableRow>
          ))}

         
        </TableBody>
      </Table>
    </section>
  )
}

export default GroceryTable
