"use server"

import {  getUserId, getUserRole } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"
import { ActionState } from "@/lib/types"
import { HomeSchema } from "@/lib/zod-schemas/home"
import { Truck } from "lucide-react"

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

      //Creating the Members for the house
      await prisma.home_Member.create({
        data:{
          house:{
            connect:{
              id:home.id
            }
          },
          member:{
            connect:{
              id:String(userID),
            }
          },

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
              type:"INVITATION"
            }
          })
         
        )
      )
    
    //Deleteing the requests and invitation after creating house
    await prisma.invitation.deleteMany({
      where:{
        OR:[
          {sender_id:String(userID)},
        ]
      }
    })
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

export async function acceptPendingInvitation(prevState:ActionState,formdata:FormData) : Promise<ActionState>{
  console.log("FormData: ",formdata)
  try{
    const userRole = await getUserRole()
    const reciver_id = formdata.get('reciver_id') as string
    const invitation_id = formdata.get("id") as string
    const house_id = formdata.get("house_id") as string
    const sender_id = formdata.get("sender_id") as string
    const sender_name = formdata.get("sender_name") as string
    if (!reciver_id && !sender_id && !invitation_id && !house_id && !userRole && !sender_name){
      return{
        success:false,
        error:"User ID not foudn!",
        message:null
    }
  }
  const found_user = await prisma.user_model.findUnique({
    where:{
      id:String(sender_id),
    }
  })
  if (!found_user){
    return{
      success:false,
      error:"Failed to fetch the user!",
      message:null
    }
  }

   await prisma.$transaction([
      prisma.home_Member.create({
        data:{
          house:{
            connect:{
              id:house_id
            }
          },
          member:{
            connect:{
              id:String(sender_id)
            },
          },

        }
      }),
      prisma.user_model.update({
        where:{
          id:String(sender_id),
        },
        data:{
          in_house:true,
          role:found_user?.role ==="ADMIN" ? "ADMIN" : "MEMBER"
        }
      }),
      prisma.invitation.deleteMany({
        where:{
          type:"REQUEST",
          OR:[
            {sender_id:String(sender_id)},
            {reciver_id:String(sender_id)}
          ]
        }
      }),
    ])

  }catch(error){
      console.log(error)
      return{
        success:false,
        message:null,
        error:"Failed to Accept Invite"
      
    }
  }
  revalidatePath("/dashboard","page")
  redirect("/dashboard")

}

export async function acceptInvitation(prevState:ActionState,formdata:FormData) : Promise<ActionState>{
  console.log("FormData: ",formdata)
  try{
    const user_id = formdata.get('user_id') as string
    const invitation_id = formdata.get("id") as string
    const house_id = formdata.get("house_id") as string
    if (!user_id && !invitation_id && !house_id){
      return{
        success:false,
        error:"User ID not foudn!",
        message:null
    }
  }
  await prisma.$transaction([
    prisma.home_Member.create({
      data:{
        house:{
          connect:{
            id:house_id
          }
        },
        member:{
          connect:{
            id:user_id
          },
        }
      }
    }),
    prisma.user_model.update({
      where:{
        id:String(user_id),
      },
      data:{
        in_house:true,
        role:"MEMBER"
      }
    }),
    prisma.invitation.deleteMany({
      where:{
        OR:[
          {sender_id:String(user_id)},
          {reciver_id:String(user_id)}
        ]
      }
    }),
  ])
  }catch(error){
      console.log(error)
      return{
        success:false,
        message:null,
        error:"Failed to Accept Invite"
      
    }
  }
  revalidatePath("/dashboard","page")
  redirect("/dashboard")
}

export async function sendRequest(prevState:ActionState,formdata:FormData):Promise<ActionState>{
  console.log("Form Data", formdata)
  try{
    const house_name = formdata.get("house_name") as string
    const house_id = formdata.get("house_id") as string
    const sender_id = await getUserId()
    const receiver_id = formdata.get("reciver_id") as string

    if (!house_id && !sender_id && !receiver_id && house_name){
      return{
        success:false,
        error:"Failed to get ID!",
        message:null
      }
    }
    const found_request = await prisma.invitation.findFirst({
      where:{
        house_id:house_id,
        sender_id:String(sender_id),
      }
    })

    if (found_request !== null){
      return {
        success:false,
        error:"You have already sent the request",
        message:null
      }
    }
    await prisma.invitation.create({
      data:{
        house:{
          connect:{
            id:house_id
          }
        },
        sender:{
          connect:{
            id:String(sender_id),
          }
        },
        reciever:{
          connect:{
            id:String(receiver_id),
          }
        },
        type:"REQUEST",
      }
    })
    return{
      success:true,
      message:`Request has been sent to ${house_name}`,
      error:null,
    }
  }catch(error){
    console.log(error)
    return{
      success:false,
      message:null,
      error:"Failed to send request!"
    }
  }
  revalidatePath("/dashboard","page")
  redirect("/dashboard")
}


export async function rejectRequest(prevState:ActionState,formdata:FormData):Promise<ActionState>{
  console.log("Form Data : ", formdata)
  try{
    const id = formdata.get("id") as string 

    if (!id){
      return {
        success:false,
        error:"House Id not found!",
        message:null
      }
    }

    await prisma.invitation.deleteMany({
      where:{
        type:"REQUEST",
        id:String(id)
      }
    })
    
  }catch(error){
    console.log(error)
    return{
      success:false,
      error:"Failed to Reject the request!",
      message:null
    }
  }
  revalidatePath("/dashboard","page")
  redirect("/dashboard")
}