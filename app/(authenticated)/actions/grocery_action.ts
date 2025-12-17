"use server"


import prisma from "@/lib/prisma"
import { ActionState, Splits } from "@/lib/types"
import { GroceriesSchema } from "@/lib/zod-schemas/groceries"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { createSplitGroceries } from "./splitter_action"
import { getUserId, getUserRole } from "@/app/(not_authenticated)/action"


export async function createGrocery(prevState:ActionState,formdata:FormData): Promise<ActionState>{
    try{
    const month = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const shop = formdata.get("shop") as string
    const price = formdata.get("amount") as string
    const house_id = formdata.get("house_id") as string
    const date = new Date()
    const date_number = date.getMonth()
    const buyer_id = await getUserId()
    if(!shop || !price || !buyer_id || !house_id){
      return {
        error:"Failed to get data for the groceries!",
        success:false,
        message:null
      }
    }

    const {success,error} = GroceriesSchema.safeParse({
        shop_name:shop,
        price:Number(price),
        month:month[date_number],
        buyer_id:buyer_id,
        house_id:house_id
    })

    if(!success){
      return{
        message:null,
        success:false,
        error:error.issues.map(e=>e.message),
      }
    }
   
  const groc = await prisma.groceries.create({
    data:{
      shop_name:shop,
      price:Number(price),
      month:month[date_number],
      status:"NOT_COMPLETED",
      house:{
        connect:{
          id:String(house_id),
        }
      },
      bought_by:{
        connect:{
          id:String(buyer_id)
        }
      },

    }
  })
  await createSplitGroceries(  
  groc.id,
  groc.buyer_id,
  groc.price
)

  }catch{
    return{
      error:"Failed to Create Groceries!",
      message:null,
      success:false
    }
  }
    revalidatePath("/dashbaord","page")
    redirect("/dashboard")
}


export async function updateGrocery(prevState:ActionState,formdata:FormData):Promise<ActionState>{
  try{
    const name = formdata.get("shop") as string
    const price = formdata.get("amount") as string
    const groceries_id = formdata.get("groceries_id") as string
    const user = await getUserRole()
    const bought_by = formdata.get("bought_by") as string

    if(!name || !user || !price || !groceries_id || !bought_by){
      return {
        success:false,
        error:"No data Found!",
        message:null
      }
    }

    const found_user = await prisma.user_model.findUnique({
      where:{
        name:bought_by,
      }
    })

    if (!user){
      return{ 
        success:false,
        error:"User not found!",
        message:null
      }
    }

    if(user.role === "ADMIN"){
      const found_groc = await prisma.groceries.findUnique({
        where:{
          id:groceries_id,
        }
      })
      await prisma.groceries.update({
        where:{
          id:found_groc?.id,
        },
        data:{
          shop_name:name,
          price:Number(price),
          bought_by:{
            connect:{
              id:String(found_user?.id)
            }
          }

        }
      })

    // Fetch all splits for this grocery
    const splits = await prisma.splits.findMany({
      where: { groc_id: groceries_id },
    })

    if (splits.length > 0) {
      const shareAmount = Math.round(Number(price) / splits.length)

      // Update all splits
      await prisma.$transaction(
        splits.map((s : Splits) =>
          prisma.splits.update({
            where: { id: s.id },
            data: {
              share_amount: shareAmount,
              paid_amount: s.user_id === found_user?.id ? Number(price) : 0,
            },
          })
        )
      )
    }

    }else{
      return{
        message:null,
        error:"Only Admins can update the groceries!",
        success:false,
      }
    }

  }catch{
    return{
      message:null,
      success:false,
      error:"Failed to Update the Grocery"
    }
  }
  revalidatePath("/dashboard","layout")
  redirect("/dashboard")
  
} 


export async function deleteGrocery(id: string) {
  try {
    if (!id) {
      return { success: false, error: "ID not found", message: null }
    }
    

    await prisma.$transaction([
      prisma.splits.deleteMany({
        where:{
          groc_id:id
        }
      }),
      prisma.groceries.delete({
        where: { id }
      })

    ])
    
  } catch {
    return {
      success: false,
      error: "Failed to delete the grocery!",
      message: null
    }
  }
  revalidatePath("/dashboard", "layout")
  redirect("/dashboard")
}


export async function deleteOldGrocery(){
  const onYearAgo = new Date()
  onYearAgo.setFullYear(onYearAgo.getFullYear() - 1)

  await prisma.groceries.deleteMany({
    where:{
      created_At:{
        lt:onYearAgo
      }
    }
  })
}


export async function deleteOldReceipt(){
   const onYearAgo = new Date()
  onYearAgo.setFullYear(onYearAgo.getFullYear() - 1)

  await prisma.splits.deleteMany({
    where:{
      created_at:{
        lt:onYearAgo
      }
    }
  })
}