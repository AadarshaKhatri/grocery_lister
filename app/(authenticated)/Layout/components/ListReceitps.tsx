"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Receipt, Receipt_members } from "@/lib/types"
import axios from "axios"
import { DollarSign, PieChart, Star, Users } from "lucide-react";

const ListReceitps = () => {
  const [receipts,setReceipt] = useState<Receipt [] | null>(null)
  const [loading,setLoading] = useState<boolean>(false)
   useEffect(()=>{

    async function fetch_request(){
      try{
        setLoading(true)
       const requests = await (await axios.get("/api/getAllReceipts")).data
       console.log("Invitation Data",requests)
       if (requests.length === 0) {
        setReceipt(null)
        return
      }
       setReceipt(requests)
      }catch{
        setReceipt(null)
      }
       finally{
         setLoading(false)
       }
      
    }
    fetch_request()

  },[]) 
  const allMembers = receipts?.flatMap(r => r.receipt_members) ?? [];

  // Find the top spender
  const topSpender = allMembers.reduce<Receipt_members | null>((max, member) => {
    if (!max) return member;
    return member.amount_spent > (max.amount_spent ?? 0) ? member : max;
  }, null);
  return (
    <section className="w-full pb-20">
      {
        loading ? (
      <div className="w-full flex flex-col border border-primary/30 rounded-md md:flex-row gap-6 md:gap-10 p-5 animate-pulse">

        {/* Share Summary */}
        <Card className="shadow-sm border-0 flex-1">
          <CardHeader>
            <CardTitle className="h-4 w-32 bg-primary/20 rounded mb-2"></CardTitle>
          </CardHeader>

          <CardContent className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-6 md:gap-10">
            {/* Total Spent */}
            <div className="flex flex-row items-center gap-3">
              <div className="h-10 w-10 bg-primary/30 rounded-full flex-shrink-0"></div>
              <div className="flex flex-col gap-1">
                <div className="h-3 w-16 bg-primary/30 rounded"></div>
                <div className="h-5 w-24 bg-primary/30 rounded"></div>
              </div>
            </div>

            {/* Members */}
            <div className="flex flex-row items-center gap-3">
              <div className="h-10 w-10 bg-primary/30 rounded-full flex-shrink-0"></div>
              <div className="flex flex-col gap-1">
                <div className="h-3 w-16 bg-primary/30 rounded"></div>
                <div className="h-5 w-12 bg-primary/30 rounded"></div>
              </div>
            </div>

            {/* Split Each */}
            <div className="flex flex-row items-center gap-3">
              <div className="h-10 w-10 bg-primary/30 rounded-full flex-shrink-0"></div>
              <div className="flex flex-col gap-1">
                <div className="h-3 w-16 bg-primary/30 rounded"></div>
                <div className="h-5 w-20 bg-primary/30 rounded"></div>
              </div>
            </div>

            {/* Top Spender */}
            <div className="flex flex-row items-center gap-3">
              <div className="h-10 w-10 bg-primary/30 rounded-full flex-shrink-0"></div>
              <div className="flex flex-col gap-1">
                <div className="h-3 w-16 bg-primary/30 rounded"></div>
                <div className="h-5 w-28 bg-primary/30 rounded"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Member Balances Table */}
        <Card className="flex-1 shadow-sm border-0 overflow-x-auto">
          <CardHeader>
            <CardTitle className="h-4 w-24 bg-primary/30 rounded mb-2"></CardTitle>
          </CardHeader>
          <CardContent>
          <table className="w-full text-left border-collapse border-spacing-0">
            <thead>
              <tr className="border-b bg-primary/40">
                <th className="w-full h-10 bg-primary/30 rounded"></th>
              </tr>
            </thead>
            <tbody className="mt-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <tr key={i} className="hover:bg-gray-100 transition ">
                  <td className=" h-10 bg-primary/20 rounded"></td>
                  <td className=" h-10 bg-primary/20 rounded"></td>
                  <td className=" h-10 bg-primary/20 rounded"></td>
                  <td className=" h-10 bg-primary/20 rounded"></td>
                </tr>
              ))}
            </tbody>
          </table>
          </CardContent>
        </Card>

      </div>
        ) :
        (
        receipts ? 

        <div className=" pt-5 md:pt-10 flex flex-col justify-center items-center gap-10">

        {receipts?.map((receipt,index)=>(
        <div key={index} className="w-full flex flex-col border-2 border-primary/50 rounded-md md:flex-row gap-6 md:gap-10 pt-5">

        {/* Share Summary */}
        <Card className="shadow-sm border-0">
            <CardHeader>
              <CardTitle className="text-xs font-semibold dark:text-secondary uppercase tracking-wide">
                Receipt Created On <strong>{ receipt && new Date(receipt.created_at).toLocaleDateString("en-US",{
                  day:"2-digit",
                  month:"long",
                  year:"numeric"
                })}</strong>
              </CardTitle>
            </CardHeader>

            <CardContent className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-6 md:gap-10">
              {/* Total Spent */}
              <div className="flex flex-row items-center gap-3">
                <div className="p-3 rounded-full bg-primary/10 flex-shrink-0">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <div className="flex flex-col">
                  <p className="text-xs md:text-sm text-muted-foreground">Total Spent</p>
                  <p className="font-bold text-xl">${receipt?.total_amount.toFixed(2)}</p>
                </div>
              </div>

              {/* Members */}
              <div className="flex flex-row items-center gap-3">
                <div className="p-3 rounded-full bg-primary/10 flex-shrink-0">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div className="flex flex-col">
                  <p className="text-xs md:text-sm text-muted-foreground">Members</p>
                  <p className="font-bold text-xl">{receipt?.receipt_members.length}</p>
                </div>
              </div>

              {/* Split Each */}
              <div className="flex flex-row items-center gap-3">
                <div className="p-3 rounded-full bg-primary/10 flex-shrink-0">
                  <PieChart className="h-6 w-6 text-primary" />
                </div>
                <div className="flex flex-col">
                  <p className="text-xs md:text-sm text-muted-foreground">Split Each</p>
                  <p className="font-bold text-xl">${receipt?.split_amount.toFixed(2)}</p>
                </div>
              </div>

              {/* Top Spender */}
              <div className="flex flex-row items-center gap-3">
                <div className="p-3 rounded-full bg-primary/10 flex-shrink-0">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <div className="flex flex-col">
                  <p className="text-xs md:text-sm text-muted-foreground">Top Spender</p>
                  <p className="font-bold text-xl">
                    {topSpender ? `${topSpender.user.name} ($${topSpender.amount_spent.toFixed(2)})` : "-"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

        {/* Member Balances Table */}
        <Card className="flex-1 shadow-sm border-0 overflow-x-auto">
          <CardHeader>
            <CardTitle className="text-xs font-semibold dark:text-secondary">Balances</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b bg-primary/10">
                  <th className="p-2 text-left">Member</th>
                  <th className="p-2 text-left">Amount Spent</th>
                  <th className="p-2 text-left">Receives / Pays</th>
                  <th className="p-2 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {receipt?.receipt_members.map((member, i) => (
                  <tr key={i} className=" hover:bg-muted/20 transition">
                    <td className="p-3 font-medium">
                    
                      {member.user?.name}
                    </td>
                    <td className="p-3 font-medium">${member.amount_spent.toFixed(2)}</td>
                    <td className="p-3 font-medium">${member.net_balance.toFixed(2)}</td>
                    <td className={`p-3 font-semibold ${member.net_balance < 0 ? 'text-red-500' : 'text-green-500' }`}>{member.net_balance > 0 ? "Receives $" : "Owes $"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
        </div>

        ))}
        </div>
        :
        <div className="w-full">
          <h2 className="text-4xl font-bold">No Receipts Available</h2>
        </div>
        )

      }
    </section>
  )
}

export default ListReceitps