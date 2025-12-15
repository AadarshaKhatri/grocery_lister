"use client"


import { UserModel } from "@/lib/types"
import axios from "axios"
import { Calendar, CheckCircle,  Mail } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"
import EditProfileDialog from "./EditProfileDialogue"
import LeaveHouse from "./LeaveHouse"

const UserProfile = () => {
  const [profile,setProfile] = useState<UserModel | null>(null)
  const [loading,setLoading] = useState<boolean>(false)


    useEffect(()=>{
    async function fetch_user_profile(){
      setLoading(true)
      const request = (await axios.get(("/api/getUserProfile"))).data
      if(!request){
        setProfile(null)
        return
      }
      setProfile(request)
      setLoading(false)
    }
    fetch_user_profile()
  },[])


  return (
    <section className="w-full">
      {
        loading ? 
        (
          <div className="p-6 flex flex-col items-center gap-6 bg-transparent animate-pulse">

            {/* PROFILE PIC SKELETON */}
            <div className="w-32 h-32 rounded-full bg-gray-300 dark:bg-gray-700" />

            {/* NAME + ROLE SKELETON */}
            <div className="text-center flex flex-col gap-y-2 w-32">
              <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-full mx-auto" />
              <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-1/2 mx-auto" />
            </div>

            {/* BUTTON / DIALOG SKELETON */}
            <div className="h-10 w-32 bg-gray-300 dark:bg-gray-700 rounded mx-auto" />

            {/* EXTRA PROFILE INFO SKELETON */}
            <div className="w-full flex flex-col gap-3 mt-2">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded-full" />
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2" />
              </div>

              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded-full" />
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2" />
              </div>

              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded-full" />
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2" />
              </div>
            </div>

          </div>

        )
        :
        (
        <div className="p-6 flex flex-col items-center gap-6 bg-transparent">

              {/* PROFILE PIC */}
                {profile?.pfp ? (
                  <Image
                  priority
                    width={100}
                    height={100}
                    src={profile.pfp}
                    quality={100}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-primary/10" />
                )}


              {/* NAME + ROLE */}
              <div className="text-center gap-y-2 flex-col">
                <h2 className="text-xl font-semibold">{profile?.name}</h2>
                <p className="text-xs text-muted-foreground">{profile?.role === "ADMIN" ? "Admin" : "Member"}</p>
              </div>
              
            <EditProfileDialog/>

              {/* EXTRA PROFILE INFO */}
              <div className="w-full flex flex-col gap-3 text-sm mt-2">

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>{profile?.email}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>Member Since: {profile?.createdAt && new Date(profile?.createdAt).toLocaleDateString()}</span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle

                    className={`w-4 h-4 ${profile?.in_house ? "text-green-600" : "text-neutral-400"}`}
                  />
                  <span>Status: {profile?.in_house ? "In House" : "Not In House"}</span>
                </div>

                {
                  profile?.role !== "ADMIN" ? 
                   <LeaveHouse/>
                  :
                  null
                }


              </div>
            </div>

        )
      }
    </section>
  )
}

export default UserProfile