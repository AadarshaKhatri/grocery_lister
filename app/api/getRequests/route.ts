import { getUserId } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"


export async function GET(){
  try{
    const user_ID = await getUserId()
    if(!user_ID){
    return NextResponse.json({
      message:"Unauthorized",
    },{
      status:401
    })
  }
    const data = await prisma.invitation.findMany({
      where:{
        type:"REQUEST",
        reciver_id:String(user_ID),
        
        
      },
      include:{
        house:true,
        sender:true,
      }
    })
    return NextResponse.json(data)
  }catch(error){
    console.log(error)
    return NextResponse.json({
      messgae:"Failed to fetch the requests",
    },{
      status:404
    })
  }
}