import { getUserHouseID, getUserId } from "@/app/(not_authenticated)/session";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";


export async function GET(){
  try{
    const userID = await getUserId()
    const house_id = await getUserHouseID()

    if(!userID || !house_id){
      return NextResponse.json({
        message:"Unauthorized",
      },{
        status:200,
      }
    )
    }

    const data = await prisma.groceries.findMany({
      where:{
        house_id:String(house_id),
        status:"COMPLETED"
      },
      include:{
        bought_by:true,
      }
    })

    return NextResponse.json(data)

  }catch(error){
    console.log(error)
    return NextResponse.json({
      message:"Failed to get the data!"
    },{
      status:404
    })
  }
}