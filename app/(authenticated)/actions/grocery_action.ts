"use server"


import { getUserId, getUserRole } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import { ActionState } from "@/lib/types"
import { GroceriesSchema } from "@/lib/zod-schemas/groceries"
import { revalidatePath } from "next/cache"


export async function createGrocery(prevStaet:ActionState,formdata:FormData): Promise<ActionState>{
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


export async function updateGrocery(prevState:ActionState,formdata:FormData):Promise<ActionState>{

  try{
    const name = formdata.get("name") as string
    const month = formdata.get("month") as string
    const price = formdata.get("price") as string
    const groceries_id = formdata.get("id") as string
    const user = await getUserRole()

    if(!name|| !month || !user || !price || !groceries_id ){
      return {
        success:false,
        error:"No data Found!",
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
          month:month,
          price:Number(price),


        }
      })
    }else{
      return{
        message:null,
        error:"Only Admins can update the groceries!",
        success:false,
      }
    }

    //Finally after check
    return{
      success:true,
      error:"Failed to get an error",
      message:null,
    }
  }catch(error){
    console.log(error)
    return{
      message:null,
      success:false,
      error:"Failed to Update the Grocery"
    }
  }
  
} 