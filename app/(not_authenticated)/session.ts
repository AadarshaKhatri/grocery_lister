"use server"
import 'server-only'
import { SignJWT, jwtVerify } from 'jose'
import { SessionPayload_Schema } from '@/lib/definations'
import z from "zod"
import { cookies } from 'next/headers'
import { cache } from 'react'
import prisma from '../../lib/prisma'

const secretKey = process.env.SESSION_SECRET
const encodedKey = new TextEncoder().encode(secretKey)
 
export async function encrypt(payload: z.infer<typeof SessionPayload_Schema>) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(encodedKey)
}
 
export async function decrypt(session: string | undefined = '') {
  try {
    if(session){
      const { payload } = await jwtVerify(session, encodedKey, {
        algorithms: ['HS256'],
      })
    return payload
    }
    else{
      return null
    }
  } catch (error) {
    console.log(error)
    console.log('Failed to verify session')
  }
}


export async function createSession(id: string,role:string) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  const session = await encrypt({ id,role, expiresAt })
  const cookieStore = await cookies()
 
  cookieStore.set('session', session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  })
}

export const verifySession = cache(async () => {
  const cookie = (await cookies()).get('session')?.value
  const session = await decrypt(cookie)
  return { role:session?.role, id: session?.id }
})


export async function deleteSession() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
}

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
    return null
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