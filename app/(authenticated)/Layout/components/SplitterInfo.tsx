import { HomeMember } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import React, { useState } from "react";

const members = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "ADMIN",
    pfp: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob@example.com",
    role: "MEMBER",
    pfp: "https://randomuser.me/api/portraits/men/34.jpg",
  },
  {
    id: "3",
    name: "Charlie Brown",
    email: "charlie@example.com",
    role: "MEMBER",
    pfp: null,
  },
  {
    id: "4",
    name: "Diana Prince",
    email: "diana@example.com",
    role: "MEMBER",
    pfp: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: "5",
    name: "Ethan Hunt",
    email: "ethan@example.com",
    role: "MEMBER",
    pfp: "https://randomuser.me/api/portraits/men/77.jpg",
  },
  {
    id: "6",
    name: "Fiona Gallagher",
    email: "fiona@example.com",
    role: "ADMIN",
    pfp: "https://randomuser.me/api/portraits/women/12.jpg",
  },
];


const SplitterInfo = () => {

  const [notInUse_members,setMembers] = useState<HomeMember[] | null>()
  return (
        <section className="w-full p-2">
          <div className="flex flex-col justify-center items-center gap-7 md:gap-12">
            {/* Ownere of the house */}
              <div className="flex flex-wrap flex-col justify-center items-center gap-2">
                  <p className="text-white text-sm">Main Admin</p>
                  <div key={members[0].id} className="flex flex-col items-center text-center ">
                    <Avatar className="w-20 h-20 rounded-full mb-2">
                      <AvatarImage
                        className="rounded-full"
                        src={members[0].pfp || "https://via.placeholder.com/48"}
                      />
                      <AvatarFallback>{members[0].name.slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold text-sm md:text-lg truncate">{members[0].name}</h3>
                    <p className="text-sm text-gray-600 md:text-md truncate">Role: {members[0].role === "ADMIN" ? "Admin":"Member"}</p>
                    <p className="text-sm text-gray-600 md:text-md truncate">{members[0].email}</p>
                  </div>
              </div>
            {/* Members of the house */}
              <div className="flex flex-wrap justify-center items-center gap-5 md:gap-10">
              {members.map((member) => (
                <div key={member.id} className="flex flex-col items-center text-center ">
                  <Avatar className="w-20 h-20 rounded-full mb-2">
                    <AvatarImage
                      className="rounded-full"
                      src={member.pfp || "https://via.placeholder.com/48"}
                    />
                    <AvatarFallback>{member.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <h3 className="font-semibold text-sm md:text-lg truncate">{member.name}</h3>
                  <p className="text-sm text-gray-600 md:text-md truncate">Role: {member.role === "ADMIN" ? "Admin":"Member"}</p>
                  <p className="text-sm text-gray-600 md:text-md truncate">{member.email}</p>
                </div>
                ))}
              </div>

          </div>

        </section>

  );
};

export default SplitterInfo;
