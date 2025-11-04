import { getUserId } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"


export async function GET(){
  try{
    const userId = await getUserId()

    if (!userId){
      return NextResponse.json({
        message:"Unauthorized",
      },
    {
      status:401,
    })
    }
    //Finding the House that the user is in
    const house = await prisma.home.findFirst({
      where:{
        OR:[
          {admin_id:String(userId)},
          {members:{
            some:{
              id:String(userId),
            }
          }}
        ]
      }
    })
    console.log("The found house is", house?.name)
    const data = await prisma.home_Member.findMany({
      where:{
        id:house?.id
      }
    })

    return NextResponse.json(data)

  }catch(error){
    console.log(error)
    return NextResponse.json({
      message:"Failed to get the Users."
    },{
      status:404
    })
  }
}