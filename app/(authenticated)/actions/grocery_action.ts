"use server"


import { getUserId } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import { ActionState } from "@/lib/types"
import { GroceriesSchema } from "@/lib/zod-schemas/groceries"
import { revalidatePath } from "next/cache"


export async function creatGrocert(prevStaet:ActionState,formdata:FormData): Promise<ActionState>{
  console.log("Create Grocery Hit!")
    try{
    const shop = formdata.get("shop") as string
    const price = formdata.get("price") as string
    const month = formdata.get("price") as string
    
    const buyer_id = await getUserId()
    if(!shop || !price || !month || !buyer_id){
      return {
        error:"Failed to get data for the groceries!",
        success:false,
        message:null
      }
    }

    const {success,error} = GroceriesSchema.safeParse({
        shop_name:shop,
        price:Number(price),
        month:month,
        buyer_id:buyer_id
    })

    if(!success){
      return{
        message:null,
        success:false,
        error:error.issues.map(e=>e.message),
      }
    }

  await prisma.groceries.create({
    data:{
      shop_name:shop,
      price:Number(price),
      month:month,
      status:"NOT_COMPLETED",
      bought_by:{
        connect:{
          id:String(buyer_id)
        }
      },

    }
  })
  revalidatePath("/dashbaord","page")
  return{
    success:true,
    message:"Groceries Created Successfully!",
    error:null
  }
  }catch(error){
    console.log(error)
    return{
      error:"Failed to Create Groceries!",
      message:null,
      success:false
    }
  }
}


export async function updateGrocery() {
  //Logic for UpdateGrocery but only can be done by admins
  
}