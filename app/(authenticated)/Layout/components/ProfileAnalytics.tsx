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
  const [loading,setLoading] = useState<boolean>(false)
  useEffect(()=>{
    async function fetch_analytics(){
      setLoading(true)
      const data = (await axios.get("/api/getUserAnalytics")).data
      if(!data){
        setAnalytics(null)
        return
      }
      setAnalytics(data)
      setLoading(false)

    }
    fetch_analytics()
  },[])


  return (
    <section className="w-full">

          {
            loading ?
            (
              <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-5 pb-6 animate-pulse">

              {/* Total Spent */}
              <div className="p-5 rounded-xl border flex flex-col gap-2">
                <div className="flex flex-row justify-between items-center">
                  <div className="h-4 w-24 bg-gray-300 dark:bg-gray-700 rounded" />
                  <div className="w-4 h-4 bg-gray-300 dark:bg-gray-700 rounded-full" />
                </div>
                <div className="h-10 w-32 bg-gray-300 dark:bg-gray-700 rounded mt-2" />
              </div>

              {/* Avg Monthly Spend */}
              <div className="p-5 rounded-xl border flex flex-col gap-2">
                <div className="flex flex-row justify-between items-center">
                  <div className="h-4 w-28 bg-gray-300 dark:bg-gray-700 rounded" />
                  <div className="w-4 h-4 bg-gray-300 dark:bg-gray-700 rounded-full" />
                </div>
                <div className="h-10 w-32 bg-gray-300 dark:bg-gray-700 rounded mt-2" />
              </div>

              {/* Total Groceries Done */}
              <div className="p-5 rounded-xl border flex flex-col gap-2">
                <div className="flex flex-row justify-between items-center">
                  <div className="h-4 w-32 bg-gray-300 dark:bg-gray-700 rounded" />
                  <div className="w-4 h-4 bg-gray-300 dark:bg-gray-700 rounded-full" />
                </div>
                <div className="h-10 w-20 bg-gray-300 dark:bg-gray-700 rounded mt-2" />
              </div>

            </div>

            )
            :
            (
              <div className="w-full grid grids-cols-1 md:grid-cols-3 gap-5 pb-6">
                
                {/* Total Spent */}
                <div className="p-5 rounded-xl border flex flex-col gap-2">
                  <div className="flex flex-row justify-between items-center">
                    <p className="text-sm text-muted-foreground">Total Spent <span className="text-xs">(This Month)</span></p>
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="text-3xl font-semibold">${analytics && analytics?.total_spent > 10000 ? "+ 9999" : analytics?.total_spent.toFixed(2)}</p>
                </div>

                {/* Avg Monthly Spend */}
                <div className="p-5 rounded-xl border flex flex-col gap-2">
                  <div className="flex flex-row justify-between items-center">
                    <p className="text-sm text-muted-foreground">Avg Monthly Spend</p>
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="text-3xl font-semibold">${analytics && analytics.average.toFixed(2)}</p>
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

            )
          }

    </section>
  )

}

export default ProfileAnalytics