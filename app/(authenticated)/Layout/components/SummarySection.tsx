import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { Receipt, Receipt_members } from "@/lib/types";
import axios from "axios";
import { Users, DollarSign, PieChart, Star } from "lucide-react";


const SummarySection = () => {

  const [receipt,setReceipt] = useState<Receipt | null>(null)
  const [loading,setLoading] = useState<boolean>(false)

   useEffect(()=>{

   async function fetch_request() {
      try {
        setLoading(true)
        const response = await axios.get("/api/getLatestReceipt")
        const requests = response.data
        console.log("Invitation Data", requests)

        if (!requests || requests.length === 0) {
          setReceipt(null)
        } else {
          setReceipt(requests)
        }
      } catch (error) {
        console.error(error)
        setReceipt(null)
      } finally {
        setLoading(false) 
      }
    }

    fetch_request()

  },[]) 
    const topSpender = receipt?.receipt_members.reduce<Receipt_members | null>((max, member) => {
      if (!max) return member
      return member.amount_spent > (max?.amount_spent ?? 0) ? member : max;
    }, null);

  return (
    <section className="w-full pt-5">
      {
        loading ?

        (
        <div className="w-full flex flex-col md:flex-row gap-6">
          {/* Big Card 1 */}
          <div className="flex-1 h-48 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse"></div>

          {/* Big Card 2 */}
          <div className="flex-1 h-48 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse"></div>
        </div>

        )
        :

        (
          receipt && receipt.receipt_members.length > 0 ?
          <div className="w-full flex flex-col justify-center items-center md:flex-row gap-6 md:gap-10">
            <Card className="shadow-sm border-0">
                <CardHeader>
                  <CardTitle className="text-xs font-semibold dark:text-secondary uppercase tracking-wide ">
                    Receipt Summary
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

            <Card className="flex-1 shadow-sm border-0 overflow-x-auto">
              <CardHeader>
                <CardTitle className="text-xs font-semibold dark:text-secondary">Balances</CardTitle>
              </CardHeader>
              <CardContent>
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b dark:bg-primary/10">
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
        :
        <div className="w-full flex flex-col justify-center items-center">
          <h3>No Receipts Created</h3>

        </div>
        )
      }
    </section>
  );
};

export default SummarySection;