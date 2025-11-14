import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Bill() {
  return (
    <div id="receipt" className="w-full flex flex-col gap-10 p-8 max-w-4xl mx-auto  rounded-2xl shadow-xl border">
      
      <header className="text-center space-y-3 border-b pb-6">
        <h1 className="text-5xl font-bold tracking-tight">88 MoonLight Avenue</h1>
        <p className="text-lg text-muted">Grocery Split Receipt</p>
        <p className="text-lg font-semibold bg-primary text-background inline-block px-4 py-2 rounded-xl">Total Expenditure: $400</p>
      </header>

      {/* Table */}
      <Card className="w-full shadow-sm border">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Share Summary (Split: $100 each)</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-left border-collapse text-white">
            <thead>
              <tr className="border-b bg-primary/20">
                <th className="p-3">Member</th>
                <th className="p-3">Amount Spent</th>
                <th className="p-3">Receives</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border- text-secondary cursor-pointer ">
                <td className="p-3 font-medium">John</td>
                <td className="p-3">$120</td>
                <td className="p-3">$40</td>
                <td className="p-3 ">No Action</td>
              </tr>
              <tr className="border-b text-secondary cursor-pointer">
                <td className="p-3 font-medium">Amy</td>
                <td className="p-3">$90</td>
                <td className="p-3">$70</td>
                <td className="p-3 text-red-500 font-semibold">Pays</td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Payment Flow */}
      <div className="flex flex-col items-center gap-6 py-6 rounded-xl border">
        <h2 className="text-xl font-semibold">Payment Flow</h2>
        <div className="flex items-center gap-10">
          <div className="flex flex-col items-center">
            <Avatar className="w-20 h-20 shadow">
              <AvatarImage src="" />
              <AvatarFallback>J</AvatarFallback>
            </Avatar>
            <p className="text-sm mt-2 font-medium">John</p>
          </div>

          <p className="text-lg font-semibold">pays to</p>

          <div className="flex flex-col items-center">
            <Avatar className="w-20 h-20 shadow">
              <AvatarImage src="" />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <p className="text-sm mt-2 font-medium">Amy</p>
          </div>
        </div>
      </div>
    </div>
  );
}
