import { getUserId } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"


export async function GET(){
  try{
    const userID = await getUserId()
    if (!userID){
      return NextResponse.json({
        message:"Unauthorized"
      },{
        status:401,
      })
    }
  
    // Finding the house ID 
    const house = await prisma.home.findFirst({
      where: {
        OR: [
          { admin_id: String(userID) }, 
          { members: { some: { member_id: String(userID) } } },
        ],

      },
    })

  const data = await prisma.groceries.findMany({
    where:{
      house_id:house?.id,
      status:"NOT_COMPLETED",
      
    },
    include:{
      bought_by:true,
    },orderBy:{
      created_At:"asc"
    }
  })
  return NextResponse.json(data)
  }catch(error){
    console.log(error)
    return NextResponse.json({
      message:"Failed to get the userID",
    },{
      status:404,
    })
  }
}