import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const SummarySection = () => {
  const members = [
    { name: "John", spent: 120, receives: 40, action: "No Action" },
    { name: "Amy", spent: 90, receives: 70, action: "Pays" },
    { name: "Mark", spent: 190, receives: -90, action: "Receives" },
  ];

  return (
    <section className="w-full flex flex-col md:flex-row gap-6 md:gap-10">
      {/* Share Summary */}
      <Card className="flex-1 shadow-sm border-0">
        <CardHeader>
          <CardTitle className="text-xs font-semibold text-secondary">Summary</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-2 gap-10 text-center">
          <div className="flex flex-col gap-1">
            <p className="text-xs md:text-sm text-muted-foreground">Total Spent</p>
            <p className="font-bold text-lg">$400</p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-xs md:text-sm text-muted-foreground">Members</p>
            <p className="font-bold text-lg">4</p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-xs md:text-sm text-muted-foreground">Split Each</p>
            <p className="font-bold text-lg">$100</p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-xs md:text-sm text-muted-foreground">Top Spender</p>
            <p className="font-bold text-lg">John ($120)</p>
          </div>
        </CardContent>
      </Card>

      {/* Member Balances Table */}
      <Card className="flex-1 shadow-sm border-0 overflow-x-auto">
        <CardHeader>
          <CardTitle className="text-xs font-semibold text-secondary">Balances</CardTitle>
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
              {members.map((m, i) => (
                <tr key={i} className=" hover:bg-muted/20 transition">
                  <td className="p-3 flex items-center gap-2 font-medium">
                    <Avatar className="w-6 h-6">
                      <AvatarFallback>{m.name[0]}</AvatarFallback>
                    </Avatar>
                    {m.name}
                  </td>
                  <td className="p-3 font-medium">${m.spent}</td>
                  <td className="p-3 font-medium">${m.receives}</td>
                  <td className={`p-3 font-semibold ${m.action === 'Pays' ? 'text-red-500' : m.action === 'Receives' ? 'text-green-500' : 'text-muted-foreground'}`}>{m.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </section>
  );
};

export default SummarySection;