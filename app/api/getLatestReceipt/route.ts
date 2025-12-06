import { getUserHouseID, getUserId } from "@/app/(not_authenticated)/session";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";


export async function GET(){
  try{
    const user_id = await getUserId()
    const house_id = await getUserHouseID()
    if(!user_id || !house_id){
      return NextResponse.json({
        message:"Unauthorized",
      },{
        status:401
      })
    }

    const receipt = await prisma.receipt.findFirst({
      where:{
        house_id:house_id,
      },
      orderBy:{
        created_at:"desc"
      },
      include:{
        receipt_members:{
        include:{
          user:true
        }
        },
        payment_flows:{
          include:{
            from_user:true,
            to_user:true
          }
        },
      }
    })
    return NextResponse.json(receipt)
  }catch(error){
    console.log(error)
    return NextResponse.json({
      message:"Internal Server Error"
    },{
      status:404
    })
  }
}