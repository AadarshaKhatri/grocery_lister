"use client"

import { 
  ShoppingCart, 
  SplitSquareHorizontal, 
  DollarSign,
  Store,
  Carrot,
  ChartNoAxesColumnIncreasing
} from "lucide-react";
import UserProfile from "./UserProfile";
import ProfileAnalytics from "./ProfileAnalytics";
import Overview from "./Overview";

// STATIC USER DATA


export default function ProfileDashboard() {

  return (
    <div className="w-full max-w-6xl mx-auto p-6 flex flex-col gap-10">

      <div className="w-full flex flex-row justify-center items-start gap-10">

        {/* LEFT PROFILE SECTION */}
        <div className="w-[300px]">
            <UserProfile/>
        </div>

        {/* RIGHT CONTENT */}
        <div className="w-full flex flex-col gap-6">

          {/* SUMMARY CARDS (NEW) */}
         <ProfileAnalytics/>


        <Overview/>





        </div>

      </div>

    </div>
  );
}
