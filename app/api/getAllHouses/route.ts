import { getUserId } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"


// Gives All the list of the houses except own
export async function GET(){
  const userId = await getUserId()
  if(!userId){
    return NextResponse.json({
      message:"Unauthorized",
    },{
      status:401
    })
  }
  try{
    const data = await prisma.home.findMany({
    where:{
      admin:{
        NOT:{
          id:String(userId)
        }
      }
    },
    include:{
      admin:true,
    }
    })
    return NextResponse.json(data)
  }catch(error){
    console.error("Error fetching requests:", JSON.stringify(error, null, 2))
    return NextResponse.json({
      message:"Failed to Fetch the houses!"
    },{
      status:404

    })
  }
}