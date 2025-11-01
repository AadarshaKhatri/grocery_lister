import { getUserId, getUserRole } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"


export async function GET(){
  try{
    const user = await getUserRole()
    const user_id = await getUserId()
    if(!user_id){
    return NextResponse.json({
      message:"Unauthorized",
    },{
      status:401
    })
  }
    if(user?.role ==="ADMIN" ){
      const users = await prisma.user_model.findMany({
        where:{
          in_house:false,
          NOT:{
            id:String(user_id)
          }
        },
        include:{
          buyer:false,
          Home:false,
          member:false,
          splits:false,
        }
      }
    )
    return NextResponse.json(users)
    }
    else{
      return NextResponse.json({
        message:"You are not an admin!",
      },{
        status:403
      })
    }
  }catch(error){
    console.log(error)
    return NextResponse.json({
      message:"Failed to fetch the user data"
    },{
      status:500
    })
  }
}