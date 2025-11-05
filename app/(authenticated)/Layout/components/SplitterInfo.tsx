import { HomeMember } from "@/lib/types";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import axios from "axios";
import React, { useEffect, useState } from "react";

// const members = [
//   {
//     id: "1",
//     name: "Alice Johnson",
//     email: "alice@example.com",
//     role: "ADMIN",
//     pfp: "https://randomuser.me/api/portraits/women/44.jpg",
//   },
//   {
//     id: "2",
//     name: "Bob Smith",
//     email: "bob@example.com",
//     role: "MEMBER",
//     pfp: "https://randomuser.me/api/portraits/men/34.jpg",
//   },
//   {
//     id: "3",
//     name: "Charlie Brown",
//     email: "charlie@example.com",
//     role: "MEMBER",
//     pfp: null,
//   },
//   {
//     id: "4",
//     name: "Diana Prince",
//     email: "diana@example.com",
//     role: "MEMBER",
//     pfp: "https://randomuser.me/api/portraits/women/65.jpg",
//   },
//   {
//     id: "5",
//     name: "Ethan Hunt",
//     email: "ethan@example.com",
//     role: "MEMBER",
//     pfp: "https://randomuser.me/api/portraits/men/77.jpg",
//   },
//   {
//     id: "6",
//     name: "Fiona Gallagher",
//     email: "fiona@example.com",
//     role: "ADMIN",
//     pfp: "https://randomuser.me/api/portraits/women/12.jpg",
//   },
// ];


const SplitterInfo = () => {

  const [notInUse_members,setMembers] = useState<HomeMember[] | null>()
  useEffect(()=>{
    async function fetch_members(){
      const request = await (await axios.get("/api/getHouseMembers")).data
      console.log("These are the house members request",request)
      if (!request || request.length === 0) {
        setMembers(null)
        return
      }
      setMembers(request)
    }
    fetch_members()
  },[])
  return (
        <section className="w-full p-2">
          <div className="flex flex-col justify-center items-center gap-7 md:gap-12">
            {/* Ownere of the house */}
              {/* <div className="flex flex-wrap flex-col justify-center items-center gap-2">
                  <p className="text-white text-sm">Main Admin</p>
                  <div className="flex flex-col items-center text-center ">
                    <Avatar className="w-20 h-20 rounded-full mb-2">
                      <AvatarImage
                        className="rounded-full"
                        src={ "https://via.placeholder.com/48"}
                      />
                      <AvatarFallback>{"Random".slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold text-sm md:text-lg truncate">Owner Name</h3>
                    <p className="text-sm text-gray-600 md:text-md truncate">Role:Owner</p>
                    <p className="text-sm text-gray-600 md:text-md truncate">owner@gmail.com</p>
                  </div>
              </div> */}
            {/* Members of the house */}
              <div className="flex flex-wrap justify-center items-center gap-5 md:gap-10">
              {notInUse_members &&
                  notInUse_members.map((member) => (
                    <div key={member.id} className="flex flex-col items-center text-center ">
                      <p className="text-sm text-white  truncate pb-2">{member.member?.role === "ADMIN" ? "Admin":"Member"}</p>
                      <Avatar className="w-20 h-20 rounded-full mb-2">
                        <div className="w-full h-full bg-primary rounded-full"></div>
                        <AvatarImage
                          className="rounded-full"
                         
                        />
                        {/* <AvatarFallback>{"Rnadom".slice(0, 2).toUpperCase()}</AvatarFallback> */}
                      </Avatar>
                      <h3 className="font-semibold text-sm md:text-lg truncate">{member.member?.name}</h3>
                      <p className="text-sm text-white/20 md:text-md truncate">{member.member?.email}</p>
                    </div>
                ))}
              </div>

          </div>

        </section>

  );
};

export default SplitterInfo;
