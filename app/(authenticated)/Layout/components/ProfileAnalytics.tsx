"use client"

import axios from "axios"
import { Calendar, DollarSign, ShoppingCart } from "lucide-react"
import { useEffect, useState } from "react"

interface ProfileAnalyuticsType{
  total_spent:number,
  average:number,
  groc_done:number
}
const ProfileAnalytics = () => {

  const [analytics,setAnalytics] = useState<ProfileAnalyuticsType|null>()

  useEffect(()=>{
    async function fetch_analytics(){
      const data = (await axios.get("/api/getUserAnalytics")).data
      if(!data){
        setAnalytics(null)
        return
      }
      setAnalytics(data)

    }
    fetch_analytics()
  },[])


  return (
    <section className="w-full">

          {/* SUMMARY CARDS (NEW) */}
          <div className="w-full grid grids-cols-1 md:grid-cols-3 gap-5 pb-6">
            
            {/* Total Spent */}
            <div className="p-5 rounded-xl border flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="text-sm text-muted-foreground">Total Spent <span className="text-xs">(This Month)</span></p>
                <DollarSign className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-3xl font-semibold">${analytics && analytics?.total_spent > 10000 ? "+ 9999" : analytics?.total_spent}</p>
            </div>

            {/* Avg Monthly Spend */}
            <div className="p-5 rounded-xl border flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="text-sm text-muted-foreground">Avg Monthly Spend</p>
                <Calendar className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-3xl font-semibold">${analytics && analytics.average}</p>
            </div>

            {/* Primary Home */}
            <div className="p-5 rounded-xl border flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="text-sm text-muted-foreground">Total Groceries Done</p>
                <ShoppingCart className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-xl font-semibold">{analytics?.groc_done}</p>
            </div>

          </div> 

    </section>
  )

}

export default ProfileAnalytics