import { getUserId } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"


export async function GET(){
  const userId = await getUserId()
  try{
    const data = await prisma.home.findMany({
    where:{
      Invitation:{
        none:{
          OR:[
            {reciver_id:String(userId)},
            {sender_id:String(userId)}

          ],
        }
      }
    },
    include:{
      admin:{
        select:{
          name:true,
        }
      }
    }
    })
    return NextResponse.json({
      "data":data,
      "status":200,
    })
  }catch(error){
    console.log(error)
    return NextResponse.json({
      message:"Failed to Fetch the houses!"
    },{
      status:404

    })
  }
}