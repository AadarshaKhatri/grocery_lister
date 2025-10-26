"use client"

import { getUser } from "@/app/(not_authenticated)/session"
import {  home, user_model } from "@/app/generated/prisma"
import axios from "axios"
import { HouseIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

interface home_Member extends home {
  house: {
    name: string
  }
}
const HeaderSec = () => {
  const [user, setUser] = useState<user_model | null>(null)
  const [houses, setHouses] = useState<home_Member| null>(null)

  useEffect(() => {
    async function fetch_user_information() {
      const user = await getUser()
      if (!user) {
        setUser(null)
        toast.error("Failed to get User Information!")
      } else {
        setUser(user)
      }
    }
    fetch_user_information()
  }, [])

  useEffect(() => {
  async function fetch_house_information() {
    const res = await axios.get("/api/getHouseInformation")
    console.log(res.data)
    if (!res.data) {
        setHouses(null)
        console.log("I didn't set the data over here")
        return
      }
    setHouses(res.data) 
  }

  fetch_house_information()
}, [])

  return (
    <section className="w-full">
      <div className="flex flex-row justify-between items-center w-full">
        <div className="flex gap-2">
          <p className="hidden md:flex text-white text-sm md:text-md">Welcome back, <strong className="ml-1"> {user?.name || "Unknown"}</strong></p>
        </div>
        <div className="flex gap-2 justify-center text-white items-center">
          <HouseIcon className="w-4 h-4 md:w-5 md:h-5" />
              <p className="text-sm md:text-md">{houses?.house.name}</p>
        </div>
      </div>
    </section>
  )
}

export default HeaderSec
