import { getUserId } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"


export async function GET(){

  try{
    const user = await getUserId()
    if(!user){
    return NextResponse.json({
      message:"Unauthorized",
    },{
      status:401
    })
  }
    const data = await prisma.home_Member.findFirst({
      where:{
        member:{
          id:String(user)
        }
      },
      include:{
        house:{
        select:{
          name:true,
        }          
        }
      }
    })
    return NextResponse.json(data)
  }catch(error){
    console.log(error)
    return NextResponse.json({
      message:"Failed to get the data!"
    },
    {
      status:404
    }
  )
  }
}