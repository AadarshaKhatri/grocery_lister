"use client"

import axios from "axios"
import { Carrot, ChartNoAxesColumnIncreasing, DollarSign, ShoppingCart, SplitSquareHorizontal, Store } from "lucide-react"
import { useEffect, useState } from "react"


interface OveriewTypes{
   total_spent:number,
  average_groc:number,
  total_logged:number,
  not_split_count:number,
  top_store:string,
  comparison:number
}
const Overview = () => {

  const [info,setInfo] = useState<OveriewTypes | null>()
  const [loading,setLoading] = useState<boolean>(false)

  useEffect(()=>{
    async function fetch_info(){
      try{
      setLoading(true)
      const data = (await axios.get("/api/getOverview")).data
      if(!data){
        setInfo(null)
        return

      }
      setInfo(data)

      }catch(error){
        console.log(error)
        setInfo(null)
      }
      finally{
        setLoading(false)
      }
     
    }
    fetch_info()
    
  },[])

  const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
  const now = new Date()
  return (
    <section className="w-full pb-20 md:pb-0">
      {
        loading 
        ? 
        (
          <div className="p-6 rounded-xl bg-transparent animate-pulse">
            <div className="h-6 w-40 bg-gray-300 dark:bg-gray-700 rounded mb-4"></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* Total Receipts */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="h-4 w-16 bg-gray-300 dark:bg-gray-700 rounded"></div>
                  <div className="w-4 h-4 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                </div>
                <div className="h-8 w-24 bg-gray-300 dark:bg-gray-700 rounded mt-2"></div>
                <div className="h-3 w-32 bg-gray-300 dark:bg-gray-700 rounded mt-1"></div>
              </div>

              {/* Total Groceries */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="h-4 w-16 bg-gray-300 dark:bg-gray-700 rounded"></div>
                  <div className="w-4 h-4 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                </div>
                <div className="h-8 w-24 bg-gray-300 dark:bg-gray-700 rounded mt-2"></div>
                <div className="h-3 w-32 bg-gray-300 dark:bg-gray-700 rounded mt-1"></div>
              </div>

              {/* Total Splits */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded"></div>
                  <div className="w-4 h-4 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                </div>
                <div className="h-8 w-24 bg-gray-300 dark:bg-gray-700 rounded mt-2"></div>
                <div className="h-3 w-32 bg-gray-300 dark:bg-gray-700 rounded mt-1"></div>
              </div>

              {/* Top Store */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded"></div>
                  <div className="w-4 h-4 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                </div>
                <div className="h-8 w-24 bg-gray-300 dark:bg-gray-700 rounded mt-2"></div>
                <div className="h-3 w-32 bg-gray-300 dark:bg-gray-700 rounded mt-1"></div>
              </div>

              {/* Average Spent */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded"></div>
                  <div className="w-4 h-4 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                </div>
                <div className="h-8 w-24 bg-gray-300 dark:bg-gray-700 rounded mt-2"></div>
                <div className="h-3 w-32 bg-gray-300 dark:bg-gray-700 rounded mt-1"></div>
              </div>

              {/* Comparisons */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded"></div>
                  <div className="w-4 h-4 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                </div>
                <div className="h-8 w-24 bg-gray-300 dark:bg-gray-700 rounded mt-2"></div>
                <div className="h-3 w-32 bg-gray-300 dark:bg-gray-700 rounded mt-1"></div>
              </div>

            </div>
          </div>

        )
        :
        (
          info ?
          <div className="p-6 rounded-xl bg-transparent ">
            <h2 className="text-lg font-semibold mb-4">Overview for this Month</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* Total Receipts */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Total</p>
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold">${info?.total_spent.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground mt-1">spent on {months[now.getMonth()]} </p>
              </div>

              {/* Total Groceries */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Groceries</p>
                  <ShoppingCart className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold">{info?.total_logged}</p>

                <p className="text-xs text-muted-foreground mt-1">groceries logged on {months[now.getMonth()]}</p>
              </div>

              {/* Total Splits */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Groceries Count</p>
                  <SplitSquareHorizontal className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold">{info?.not_split_count}</p>

               
                <p className="text-xs text-muted-foreground mt-1">groceries left to be splitted</p>
              </div>

              {/* Total Users */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Top Store</p>
                  <Store className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold">{info?.top_store}</p>
                <p className="text-xs text-muted-foreground mt-1">most groceries done</p>
              </div>

              {/* House Members */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Average Spent</p>
                  <Carrot className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold">$ {info?.average_groc.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground mt-1">per groceries</p>
              </div>

              {/* Pending Actions */}
              <div className="p-4 rounded-xl border flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Comparisons</p>
                  <ChartNoAxesColumnIncreasing className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold">{info?.comparison === 0 ? "-":info?.comparison.toFixed(2)} %</p>
                <p className="text-xs text-muted-foreground mt-1">than previous month</p>
              </div>

            </div>
          </div>
          :
          <div className="hidden md:flex justify-center items-center md:pt-20">
            <h3 className="text-2xl">No Data Available to Display</h3>
          </div>
          
        )
      }
      </section>
  )
}

export default Overview