import { getUserId } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"


export async function GET(){
  try{
    const userID = await getUserId()

    if(!userID){
      return NextResponse.json({
        message:"Unauthorized"
      },{
        status:401
      })
    }

    const data = await prisma.user_model.findUnique({
      where:{
        id:String(userID)
      }
    })

    return NextResponse.json(data)
  }catch(error){
    console.log(error)
    return NextResponse.json({
      message:"Failed to get the data"
    })    
  }
}