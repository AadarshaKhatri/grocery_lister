import { getUserId } from "@/app/(not_authenticated)/action"
import prisma from "@/lib/prisma"
import { Groceries } from "@/lib/types"
import { NextResponse } from "next/server"

interface allUserGrocTypes  {
  price:number,
  created_At:Date
}

export async function GET(){
  try{

    //Returns total_spent, avg_spent, total_groc_done

    const userId = await getUserId()

    if(!userId){
      return NextResponse.json({
        message:"Unauthorized",
      },
      {
        status:401,
      }
        )
    }
    const now = new Date()
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1)
    const found_user = await prisma.user_model.findUnique({
      where:{
        id:String(userId),
      }
    })
    
  const allUserGrocs : allUserGrocTypes[] = await prisma.groceries.findMany({
      where: {
        buyer_id: found_user?.id,
      },
      select: {
        price: true,
        created_At: true,
      },
    });

    const user_groc_done  : Groceries []= await prisma.groceries.findMany({
      where:{
        buyer_id:found_user?.id,
        created_At:{
          gte:monthStart,
          lt:monthEnd,
        }
      },
      include:{
        splits:true,
      }
    })  


    const weekTotals : Record<string,number> = {};
    function getWeekNumber(date: Date) {
          const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
          const dayNum = d.getUTCDay() || 7;
          d.setUTCDate(d.getUTCDate() + 4 - dayNum);
          const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
          return Math.ceil((((Number(d)) - (Number(yearStart))) / 86400000 + 1) / 7);
    }
    for (const item of allUserGrocs) {
      const y = item.created_At.getFullYear();
      const w = getWeekNumber(item.created_At)
      const key = `${y}-W${w}`;

      if (!weekTotals[key]) weekTotals[key] = 0;
      weekTotals[key] += item.price;
    }

    const weekValues = Object.values(weekTotals);
    const avgWeeklySpent =
      weekValues.length > 0
        ? weekValues.reduce((a, b) => a + b, 0) / weekValues.length
        : 0;


    const total_spent = user_groc_done.reduce((total : number,groc :Groceries)=>{
      return groc.price + total
    }, 0)

    const total_groc_done = user_groc_done.length

    return NextResponse.json({
      total_spent:total_spent,
      average:avgWeeklySpent,
      groc_done:total_groc_done
  })
    
  }catch{
    return NextResponse.json({
      message:"Failed to get the userID",
    },{
      status:404,
    })
  }
}