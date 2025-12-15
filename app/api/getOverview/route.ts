import { getUserHouseID, getUserId } from "@/app/(not_authenticated)/action"
import prisma from "@/lib/prisma"
import { Groceries } from "@/lib/types"
import { NextResponse } from "next/server"



export async function GET(){
  try{
    const userID = await getUserId()
    const houseID = await getUserHouseID()
    if(!userID || !houseID){
      return NextResponse.json({
        message:"Unauthorized",
      },{
        status:401
      })
    }

    const now = new Date()
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1)
    

    const previousMonthStart = new Date(now.getFullYear(), now.getMonth()-1, 1)
    const previousMonthEnd = new Date(now.getFullYear(), now.getMonth(), 1)

    const this_month_groc:Groceries[] = await prisma.groceries.findMany({
      where:{
        house_id:houseID,
        created_At:{
          gte:monthStart,
          lt:monthEnd
        }
      }

    })

    const previous_month:Groceries[] = await prisma.groceries.findMany({
      where:{
        house_id:houseID,
        created_At:{
          gte:previousMonthStart,
          lt:previousMonthEnd
        }
      }
    })
    
    let percentChange = 0;

    

    const total_spent_month = this_month_groc.reduce((total:number,groc:Groceries)=>{
      return groc.price + total
    },0)

    const previous_spent_month = previous_month.reduce((total:number,groc:Groceries)=>{
      return groc.price + total
    },0)


    if (previous_month.length > 0) {
    percentChange = ((total_spent_month - previous_spent_month) / previous_spent_month) * 100;
    
    }

    const average_groc = total_spent_month / this_month_groc.length

    const total_logged = this_month_groc.length

    const not_splitted_groceries:Groceries[] =  await prisma.groceries.findMany({
      where:{
        house_id:houseID,
        status:"NOT_COMPLETED"
      }
    })

    const top_store= await prisma.groceries.groupBy({
      by:["shop_name"],
      where:{
        house_id:houseID
      },
      _count:{
        shop_name:true,
      },
      orderBy:{
        _count:{
          shop_name:"desc"
        }
      },
      take:1
  })


  return NextResponse.json({
      total_spent:total_spent_month,
      average_groc:average_groc,
      total_logged:total_logged,
      not_split_count:not_splitted_groceries.length,
      top_store:top_store[0].shop_name,
      comparison:percentChange

  })
  }catch{
    return NextResponse.json({
      message:"Failed to get the data"
    },
    {
      status:404
    })
  }
}