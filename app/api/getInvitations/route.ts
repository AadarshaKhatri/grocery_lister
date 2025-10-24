import { getUserId } from "@/app/(not_authenticated)/session";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(){
  try{
    const userID = await getUserId()

    const invitation = await prisma.invitation.findMany({
      where:{
      reciver_id:{
        equals:String(userID)
      },
      },
      include:{
        house:true,
        sender:true
      }
    })
    return NextResponse.json({
      data:invitation,
      status:200,
    })
  }catch(error){
    console.log(error)
    return NextResponse.json({
      message:"Failed to fetch invitations",
    },{
      status:404
    })
  }
}