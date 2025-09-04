"use server"

import {  getUserId, getUserRole } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import { ActionState } from "@/lib/types"
import { HomeSchema } from "@/lib/zod-schemas/home"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createHome(prevState:ActionState,formdata:FormData):Promise<ActionState>{
  console.log("Create Home Hit Sucessfully!")
  try{
    const house_name = formdata.get("name") as string
    const userRole = await getUserRole()
    const userID = await getUserId()

    if(!house_name || !userRole || !userID){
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
    if(userRole==="ADMIN"){
       await prisma.home.create({
        data:{
          name:String(house_name),
          admin:{
            connect:{
              id:String(userID),
            }

          }
        }
      })
      revalidatePath("/dashboard","page")
      redirect("/dashboard")
    }else{
      return{
        success:false,
        error:"Only Admins can create!",
        message:null
      }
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

export async function deleteHome(prevState:ActionState,formdata:FormData){
  console.log("Delete Home Hit Sucessfully!")
  const homeID = formdata.get("home_id") as string
  console.log(homeID)
  try{
    //Logic For Home Deletion 
  }
  catch(error){
    console.log(error)
  }
}

export async function updateHome(prevState:ActionState,formdata:FormData){
  console.log("Update Home Hit Sucessfully!")
  const homeID = formdata.get("home_id") as string
  console.log(homeID)
  try{
    //Logic For Home Update 
  }
  catch(error){
    console.log(error)
  }
}