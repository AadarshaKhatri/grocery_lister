import { Button } from "@/components/ui/button";
import { 
  Mail, 
  CheckCircle, 
  Calendar, 
  Home, 
  FileText, 
  ShoppingCart, 
  SplitSquareHorizontal, 
  DollarSign,
  Store,
  Carrot,
  ChartNoAxesColumnIncreasing
} from "lucide-react";

// STATIC USER DATA
const user = {
  name: "Aadarsha Khatri",
  email: "aadarsha@example.com",
  role: "MEMBER",
  in_house: true,
  pfp: null,
  createdAt: "2025-01-01T00:00:00.000Z",
  Home: ["88 MoonLight Avenue", "Beta House"], // better data
  member: ["Alpha House"],
  receipt: [],
  buyer: [],
  splits: [],
  totalSpent: 0,
  avgMonthly: 0,
};

export default function ProfileDashboard() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6 flex flex-col gap-10">

      <div className="w-full flex flex-row justify-center items-start gap-10">

        {/* LEFT PROFILE SECTION */}
        <div className="w-[300px]">
          <div className="p-6 flex flex-col items-center gap-6 bg-transparent">

            {/* PROFILE PIC */}
            <img
              src={user.pfp || "https://picsum.photos/300"}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover"
            />

            {/* NAME + ROLE */}
            <div className="text-center">
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-xs text-muted-foreground">{user.role}</p>
            </div>

            <Button className="w-full" variant="outline">
              Edit Profile
            </Button>

            {/* EXTRA PROFILE INFO */}
            <div className="w-full flex flex-col gap-3 text-sm mt-2">

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>{user.email}</span>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span>Member Since: {new Date(user.createdAt).toLocaleDateString()}</span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle
                  className={`w-4 h-4 ${user.in_house ? "text-green-600" : "text-neutral-400"}`}
                />
                <span>Status: {user.in_house ? "In House" : "Not In House"}</span>
              </div>


            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="w-full flex flex-col gap-6">

          {/* SUMMARY CARDS (NEW) */}
          <div className="w-full grid grid-cols-3 gap-5 pb-6">
            
            {/* Total Spent */}
            <div className="p-5 rounded-xl border flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="text-sm text-muted-foreground">Total Spent <span className="text-xs">(This Month)</span></p>
                <DollarSign className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-3xl font-semibold">${user.totalSpent}</p>
            </div>

            {/* Avg Monthly Spend */}
            <div className="p-5 rounded-xl border flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="text-sm text-muted-foreground">Avg Monthly Spend</p>
                <Calendar className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-3xl font-semibold">${user.avgMonthly}</p>
            </div>

            {/* Primary Home */}
            <div className="p-5 rounded-xl border flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="text-sm text-muted-foreground">Total Groceries Done</p>
                <ShoppingCart className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-xl font-semibold">{user.member[0] || "—"}</p>
            </div>

          </div>


          {/* OVERVIEW */}
          <div className="p-6 rounded-xl bg-transparent">
            <h2 className="text-lg font-semibold mb-4">Overview</h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

              {/* Total Receipts */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Average</p>
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold">$1,346</p>
                <p className="text-xs text-muted-foreground mt-1">spent on November </p>
              </div>

              {/* Total Groceries */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Groceries</p>
                  <ShoppingCart className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold">54</p>

                <p className="text-xs text-muted-foreground mt-1">groceries logged this week</p>
              </div>

              {/* Total Splits */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Groceries Count</p>
                  <SplitSquareHorizontal className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold">89</p>

               
                <p className="text-xs text-muted-foreground mt-1">groceries left to be splitted</p>
              </div>

              {/* Total Users */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Top Store</p>
                  <Store className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold">Haat Bazzar</p>
                <p className="text-xs text-muted-foreground mt-1">most groceries done</p>
              </div>

              {/* House Members */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Average Spent</p>
                  <Carrot className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold">$ 24</p>
                <p className="text-xs text-muted-foreground mt-1">per groceries</p>
              </div>

              {/* Pending Actions */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Comparisons</p>
                  <ChartNoAxesColumnIncreasing className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold">17 %</p>
                <p className="text-xs text-muted-foreground mt-1">higher than previous month</p>
              </div>

            </div>
          </div>





        </div>

      </div>

    </div>
  );
}
