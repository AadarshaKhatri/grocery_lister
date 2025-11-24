import { Button } from "@/components/ui/button";
import { 
  Mail, 
  CheckCircle, 
  Calendar, 
  Home, 
  FileText, 
  ShoppingCart, 
  SplitSquareHorizontal, 
  DollarSign
} from "lucide-react";

// STATIC USER DATA
const user = {
  name: "Aadarsha Khatri",
  email: "aadarsha@example.com",
  role: "MEMBER",
  in_house: true,
  pfp: null,
  createdAt: "2025-01-01T00:00:00.000Z",
  Home: ["Alpha House", "Beta House"], // better data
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

              <div className="flex flex-col gap-1">
                <p className="text-muted-foreground text-xs">Primary Home</p>
                <p>{user.member[0] || "—"}</p>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-muted-foreground text-xs">Total Spent</p>
                <p className="font-semibold">${user.totalSpent}</p>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-muted-foreground text-xs">Avg Monthly Spend</p>
                <p className="font-semibold">${user.avgMonthly}</p>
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
                <p className="text-sm text-muted-foreground">Total Spent</p>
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
                <p className="text-sm text-muted-foreground">Primary Home</p>
                <Home className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-xl font-semibold">{user.member[0] || "—"}</p>
            </div>

          </div>


          {/* ACCOUNT OVERVIEW */}
        <div className="p-6 rounded-xl bg-transparent">
          <h2 className="text-lg font-semibold mb-4">Account Overview</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

            {/* Total Spent */}
            <div className="p-4 rounded-xl border flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Total Spent</p>
                <DollarSign className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-semibold">${user.totalSpent}</p>
              {/* Static progress bar for this month */}
              <div className="w-full h-2 bg-gray-200 rounded-full mt-2">
                <div className="h-2 bg-green-500 rounded-full" style={{ width: "60%" }}></div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">60% of monthly budget</p>
            </div>

            {/* Avg Monthly Spend */}
            <div className="p-4 rounded-xl border flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Avg Monthly</p>
                <Calendar className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-semibold">${user.avgMonthly}</p>
              {/* Static sparkline bar chart */}
              <svg width="100%" height="40">
                <rect x="0" y="20" width="10" height="20" fill="#4ade80" />
                <rect x="15" y="10" width="10" height="30" fill="#4ade80" />
                <rect x="30" y="5" width="10" height="35" fill="#4ade80" />
                <rect x="45" y="15" width="10" height="25" fill="#4ade80" />
                <rect x="60" y="10" width="10" height="30" fill="#4ade80" />
                <rect x="75" y="0" width="10" height="40" fill="#4ade80" />
              </svg>
            </div>

            {/* Groceries Bought */}
            <div className="p-4 rounded-xl border flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Groceries Bought</p>
                <ShoppingCart className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-semibold">{user.buyer.length}</p>
              {/* Static pie chart */}
              <svg viewBox="0 0 36 36" className="w-16 h-16 mt-2">
                <path
                  d="M18 2a16 16 0 1 1-0.001 0"
                  fill="none"
                  stroke="#d1d5db"
                  strokeWidth="4"
                />
                <path
                  d="M18 2a16 16 0 1 1 0 32"
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="4"
                  strokeDasharray="70,100"
                />
              </svg>
              <p className="text-xs text-muted-foreground mt-1">70% split completed</p>
            </div>

            {/* Splits Done */}
            <div className="p-4 rounded-xl border flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Splits Done</p>
                <SplitSquareHorizontal className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-semibold">{user.splits.length}</p>
              <div className="w-full h-2 bg-gray-200 rounded-full mt-2">
                <div className="h-2 bg-blue-500 rounded-full" style={{ width: "45%" }}></div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">45% of active splits</p>
            </div>

            {/* Primary Home */}
            <div className="p-4 rounded-xl border flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Primary Home</p>
                <Home className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-xl font-semibold">{user.member[0] || "—"}</p>
            </div>

          </div>
        </div>



        </div>

      </div>

    </div>
  );
}
