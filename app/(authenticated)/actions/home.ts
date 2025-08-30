"use server"

import { getUser } from "@/app/(not_authenticated)/session"
import { ActionState } from "@/lib/types"
import { HomeSchema } from "@/lib/zod-schemas/home"

export async function createHome(prevState:ActionState,formdata:FormData):Promise<ActionState>{
  console.log("Create Home Hit Sucessfully!")
  try{
    const house_name = formdata.get("name") as string
    const user = await getUser()

    if(!house_name || !user){
      return{
        success:false,
        error:"Failed to get data!",
        message:null,
      }
    }
    const {success,error}  = HomeSchema.safeParse({
      name:house_name,
     })
    if(!success){
      return{
        success:false,
        error:error.issues.map(e=>e.message),
        message:null,

      }
    }

    //Create home query left!
    return{
      success:true,
      error:null,
      message:"Home Create Successfully"
    }
  }catch(error){
    console.log(error)
    return{
      success:false,
      error:"Failed to create Home!",
      message:null

    }
  }
}