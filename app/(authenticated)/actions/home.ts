"use server"

import {  getUserId, getUserRole } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import { ActionState } from "@/lib/types"
import { HomeSchema } from "@/lib/zod-schemas/home"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"


export async function createHome(prevState:ActionState,formdata:FormData):Promise<ActionState>{
  console.log("Create Home Hit Sucessfully!")
  console.log("Form Data",formdata)
  try{
    const house_name = formdata.get("name") as string
    const userID = await getUserId()
    const memebers_id = formdata.getAll("members")
    const userRole = await getUserRole()
    if(!house_name || !userRole?.role || !memebers_id || !userID){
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
    const existingUsers = await prisma.user_model.findMany({
          where: { id: { in: memebers_id.map(id => String(id)) } }
        });
    
    console.log("These are the existing users: ",existingUsers)
    if(!existingUsers){
      return{
        success:false,
        error:"Users not in the database",
        message:null,
      }
    }
    //Checking if same house is there or not
      const FoundHome = await prisma.home.findFirst({
      where :{ 
        name:house_name,
      },
    })

    if (FoundHome !== null){
      return{
        success:false,
        error:"Home already exists! Please pick another name",
        message:null,
      }
    }

    if(userRole.role==="ADMIN"){
      // Creating House before
      const home = await prisma.home.create({
        data: {
          name: String(house_name),
          
          admin: { connect: { id: String(userID) } }
        }
      })
        
      // Updates the users are inside the house
      await prisma.user_model.update({
        where:{
          id:String(userID)
        },
        data:{
          in_house:true,
        }
      })

      //Creating Invitation for the users
      await prisma.$transaction(
        memebers_id.map((memeber_id)=>
          prisma.invitation.create({
            data:{
              house:{
                connect:{
                  id:home.id
                }
              },
              sender:{
                connect:{
                  id:String(userID),
                }
              },
              reciever:{
                connect:{
                  id:String(memeber_id)
                }
              },
            }
          })
        )
      )
    console.log("These are the existing users after update: ",existingUsers)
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
  revalidatePath("/dashboard","page")
  redirect("/dashboard")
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

export async function acceptInvitation(prevState:ActionState,formdata:FormData){
  console.log("FormData: ",formdata)
  try{
    const user_id = formdata.get('user_id') as string
    
    if (!user_id){
      return{
        s
      }
    }
  }catch(error){
      console.log(error)
      return{
        succces:false,
        messgage:null,
        error:"Failed to Accept Invite"
      
    }
  }
}