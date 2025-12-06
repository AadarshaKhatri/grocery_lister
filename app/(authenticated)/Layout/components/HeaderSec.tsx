"use client"

import { Home, UserModel } from "@/lib/types"

import axios from "axios"
import { HouseIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

interface home_Member extends Home {
  house: {
    name: string
  }
}
const HeaderSec = () => {
  const [user, setUser] = useState<UserModel | null>(null)
  const [houses, setHouses] = useState<home_Member| null>(null)
  const [loading,setLoading] = useState<boolean>(false)

  useEffect(() => {
    async function fetch_user_information() {
      setLoading(true)
      const user = await (await axios.get("/api/getUserProfile")).data
      if (!user) {
        setUser(null)
        toast.error("Failed to get User Information!")
      } 
        setUser(user)
        setLoading(false)
    }
    fetch_user_information()
  }, [])

  useEffect(() => {
  async function fetch_house_information() {
    setLoading(true)
    const res = await axios.get("/api/getHouseInformation")
    console.log(res.data)
    if (!res.data) {
        setHouses(null)
        console.log("I didn't set the data over here")
        return
      }
    setHouses(res.data) 
    setLoading(false)
  }

  fetch_house_information()
}, [])

  return (
    <section className="w-full">
      {
        loading ? 
        (
        <div className="flex flex-row justify-between items-center w-full">
            {/* Left: Welcome text */}
            <div className="flex gap-2">
              <div className="hidden md:flex flex-col gap-1">
                <div className="h-4 w-40 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              </div>
            </div>

            {/* Right: House info */}
            <div className="flex gap-2 justify-center items-center">
              <div className="w-5 h-4  bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              <div className="h-4 w-40 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            </div>
          </div>
        )
        :
        <div className="flex flex-row justify-between items-center w-full">
          <div className="flex gap-2">
            <p className="hidden md:flex  dark:text-white text-sm md:text-md">Welcome back, <strong className="ml-1"> {user?.name || "Unknown"}</strong></p>
          </div>
          <div className="flex gap-2 justify-center dark:text-white items-center">
            <HouseIcon className="w-4 h-4 md:w-5 md:h-5" />
                <p className="text-sm md:text-md">{houses?.house.name}</p>
          </div>
        </div>

      }
    </section>
  )
}

export default HeaderSec
