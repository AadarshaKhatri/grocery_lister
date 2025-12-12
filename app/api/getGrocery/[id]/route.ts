import { getUserId } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import {  NextResponse } from "next/server"



export async function GET(request:Request,
  {params}:{params: Promise<{id:string}>}
){


  try{
    const  userID = await  getUserId()
    if(!userID){
      return NextResponse.json({
        message:"Unauthorized",

      },{
        status:401
      })
    }
    const {id} = await params

    const data = await prisma.groceries.findUnique({
      where:{
        id:String(id),
      },
    include:{
      bought_by:true
    }
    })
    return NextResponse.json(data)
  }catch(error){
    console.log(error)
    return NextResponse.json({
      messsage:"Failed  to get the data!"
    },{
      status:404
    })
  }
}