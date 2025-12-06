import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { HomeMember } from "@/lib/types";
import axios from "axios";
import React, { useEffect, useState } from "react";



const SplitterInfo = () => {

  const [notInUse_members,setMembers] = useState<HomeMember[] | null>()
  const [loading,setLoading] = useState<boolean>(false)
  useEffect(()=>{
    async function fetch_members(){
      setLoading(true)
      const request = await (await axios.get("/api/getHouseMembers")).data
      console.log("These are the house members request",request)
      if (!request || request.length === 0) {
        setMembers(null)
        return
      }
      setMembers(request)
      setLoading(false)
    }
    fetch_members()
  },[])
  return (
        <section className="w-full p-2">
          {
            loading ? 
            (
              <div className="flex flex-col justify-center items-center gap-7 md:gap-12">
              <div className="flex flex-wrap justify-center items-center gap-5 md:gap-10">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex flex-col items-center text-center">
                    {/* Role */}
                    <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded mb-2 animate-pulse"></div>

                    {/* Avatar */}
                    <div className="w-20 h-20">
                      <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
                    </div>

                    {/* Name */}
                    <div className="h-4 w-20 md:w-24 bg-gray-200 dark:bg-gray-700 rounded mt-3 animate-pulse"></div>

                    {/* Email */}
                    <div className="h-3 w-24 md:w-32 bg-gray-200 dark:bg-gray-700 rounded mt-1 animate-pulse"></div>
                  </div>
                ))}
              </div>
            </div>

            ) 
            :
            (

            <div className="flex flex-col justify-center items-center gap-7 md:gap-12">
           
            {/* Members of the house */}
              <div className="flex flex-wrap justify-center items-center gap-5 md:gap-10">
              {notInUse_members &&
                  notInUse_members.map((member) => (
                    <div key={member.id} className="flex flex-col items-center text-center  ">
                      <p className="text-sm dark:text-white  truncate pb-2">{member.member?.role === "ADMIN" ? "Admin":"Member"}</p>
                      {
                        member.member && member.member?.pfp !==null ?
                        <div className="w-20 h-20">
                    <Avatar className="w-20 h-20 rounded-full overflow-hidden">
                      <AvatarImage
                        src={member.member?.pfp}
                        className="object-cover w-full h-full"
                      />
                      <AvatarFallback className="bg-gray-700 dark:text-white flex items-center justify-center w-full h-full">
                        {member.member?.name?.slice(0, 2).toUpperCase() || "NA"}
                      </AvatarFallback>
                    </Avatar>
                          </div>
                      :
                      <Avatar className="w-20 h-20">
                        <AvatarFallback className="bg-primary/20 dark:text-white flex items-center justify-center w-full h-full">
                            {member.member?.name?.slice(0,2).toUpperCase() || "NA"}
                          </AvatarFallback>
                      </Avatar>


                      }
                      <h3 className="font-semibold text-sm md:text-lg truncate md:pt-5">{member.member?.name}</h3>
                      <p className="text-sm dark:text-white/20 md:text-md truncate">{member.member?.email}</p>

                      
                    </div>
                ))}
              </div>

           </div>
            )
          }

        </section>

  );
};

export default SplitterInfo;
