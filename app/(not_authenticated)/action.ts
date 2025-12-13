"use server"

import { cache } from "react"
import { verifySession } from "./session"
import prisma from "@/lib/prisma"
import { redirect } from "next/navigation"


export const  getUser = cache(async() =>{
  const session = await verifySession()
  if (!session) {
    return null
  }

  try{
    const user = await prisma.user_model.findUnique({
      where:{
        id:String(session?.id),
      }}
    )
  return user
  }catch(error){
    console.log(error)
    return null
  }
})

export const getUserId = cache(async()=>{
  const session = await verifySession()

  if (!session) {
    return {
      error:"Failed to verify session!",
 
    }
  }
  try{
    const userId  = await prisma.user_model.findUnique({
      select:{
        id:true,
      },
      where:{
        id:String(session.id),
      }
    })
    return userId?.id
  }catch(error){
    return {
      error:error
    }
  }

})


export const getUserRole = cache(async()=>{
  const session = await verifySession()

  if (!session) {
    return null
  }

  try{
    const user  = await prisma.user_model.findUnique({
      select:{
        role:true,
        in_house:true
      },
      where:{
        id:String(session.id),
      }
    })
    return user 
  }
  catch(error){
    console.log(error)
    return null
  }
})

export const getUserHouseID = cache(async()=>{

  const session = await verifySession()

  if (!session){
    redirect("/login")
  }
  try{
    const house = await prisma.home.findFirst({
      where:{
        OR:[
          {admin_id:String(session.id)},
          {members:{some:{member_id:String(session.id)}}}
        ]
      }
    })
    return house?.id
  }catch(error){
    console.log(error)
    return null
  }
})