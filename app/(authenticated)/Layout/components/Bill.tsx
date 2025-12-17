import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useEffect, useState } from "react";
import axios from "axios";
import { HomeMember, Receipt, Receipt_members } from "@/lib/types";

export default function Bill() {
  const [house,setHouse] = useState<HomeMember | null>(null)
  const [receipt,setReceipt] = useState<Receipt | null>(null)

  useEffect(()=>{
    async function fetch_hosue_information(){
      const request = (await (axios.get("/api/getHouseInformation"))).data
      if (!request){
        setHouse(null)
        return
      }
      setHouse(request)
    }
    fetch_hosue_information()
  }, [])

    useEffect(()=>{
    async function fetch_latest_receipt(){
        const request = (await (axios.get("/api/getLatestReceipt"))).data
        if (!request){
          setReceipt(null)
          return
        }
        setReceipt(request)
    }
    fetch_latest_receipt()
  }, [])

    const topSpender = receipt?.receipt_members.reduce<Receipt_members | null>((max, member) => {
        if (!max) return member
        return member.amount_spent > (max?.amount_spent ?? 0) ? member : max;
      }, null);



  return (
    <div
      id="receipt"
      className="md:w-[795px] mx-auto flex flex-col gap-4 p-4 rounded-xl border bg-background text-sm"
    >
      {/* Header */}
      <header className="text-center space-y-1 ">
        <h1 className="text-2xl font-bold tracking-tight">{house?.house?.name}</h1>
        <p className="text-base text-muted-foreground">Grocery Split Receipt</p>
      </header>

      <Separator/>
      {/* Share Summary */}
      <Card className="shadow-sm border-0 page-break-inside-avoid">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Summary</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
          <div>
            <p className="text-xs text-muted-foreground">Total Spent</p>
            <p className="font-bold">${receipt?.total_amount.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Members</p>
            <p className="font-bold">{receipt?.receipt_members.length}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Split Each</p>
            <p className="font-bold">${receipt?.split_amount.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Top Spender</p>
            <p className="font-bold">{topSpender?.user.name} {`(${topSpender?.amount_spent.toFixed(2)})`}</p>
          </div>
        </CardContent>
      </Card>

      {/* Member Balances Table */}
      <Card className="shadow-sm border-0 page-break-inside-avoid">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Balances</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b bg-primary/10">
                <th className="p-2">Member</th>
                <th className="p-2">Amount Spent</th>
                <th className="p-2">Receives / Pays</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {receipt && receipt.receipt_members.length > 0 ?
                receipt?.receipt_members.map((m, i) => (
                  <tr key={i} className="border-b hover:bg-muted/30 transition">
                    <td className="p-4 font-medium">{m.user.name}</td>
                    <td className="p-4">${m.amount_spent.toFixed(2)}</td>
                    <td className="p-4">${m.net_balance.toFixed(2)}</td>
                    <td className={`p-3 font-semibold ${m.net_balance < 0 ? 'text-red-500' : 'text-green-500' }`}>{m.net_balance > 0 ? "Receives $" : "Owes $"}</td>
                  </tr>
                ))
                  :
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-gray-400">
                      No Members Allowed
                    </td>
                  </tr>
              }
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Payment Flow Row */}
      <Card className="shadow-sm border-0 page-break-inside-avoid">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Payment Flow</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full flex items-center justify-center gap-6 overflow-x-auto">
            {receipt?.payment_flows.map((p, i) => (
              <div key={i} className="flex items-center gap-2 border p-2 rounded-lg">
                <div className="flex flex-col items-center gap-1">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src="" />
                    <AvatarFallback></AvatarFallback>
                  </Avatar>
                  <p className="text-xs font-medium">{p.from_user?.name}</p>
                </div>
                <p className="text-sm font-semibold">pays ${Math.round(p.amount)} to</p>
                <div className="flex flex-col items-center gap-1">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src="" />
                    <AvatarFallback></AvatarFallback>
                  </Avatar>
                  <p className="text-xs font-medium">{p.to_user?.name}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <footer className="text-center text-xs text-muted-foreground pt-2">
        Trollio (Cart it. Track it.) • {receipt && new Date(receipt.created_at).toLocaleDateString("en-US",{
            day:"numeric",
            month:"short",
            year:"numeric"
          })}
      </footer>
    </div>
  );
}
