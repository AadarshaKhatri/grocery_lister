"use server"

import { getUserId } from "@/app/(not_authenticated)/session";
import prisma from "@/lib/prisma";
import { ActionState } from "@/lib/types";
import { UpdateScheam } from "@/lib/zod-schemas/auth";
import { DeleteObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { createPresignedPost } from "@aws-sdk/s3-presigned-post";
import axios from "axios";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { nanoid } from "nanoid";


export async function updateUserProfile(prevState:ActionState,formdata:FormData):Promise<ActionState>{
  console.log("FormData",formdata)
  try{
    const userId = await getUserId()
    const profile = formdata.get("profile") as File
    const username = formdata.get("username") as string
    const email = formdata.get("email") as string

    if (profile.size > 3145728){
      return{
        success:false,
        error:"Images shoudl be less than 3mb!",
        message:null
      }

    }
    if(!profile||!userId|| !username || !email){
      return{
        success:false,
        error:"User not found!",
        message:null
      }
    }
    

    const update_form = UpdateScheam.safeParse({ username, email })
    if (!update_form.success) {
      return {
        success: false,
        message: null,
        error: update_form.error.issues.map(e => e.message).join(", "), // flatten
      }
    }
    
    const res = await UploadImage(profile)
  
    if(!res){
      return {
        success:false,
        error:"Failed to upload the Image",
        message:null,
      }
    }
      
    const found_user = await prisma.user_model.findUnique({
      where:{
        id:String(userId)
      }
    })

    if (found_user?.pfp){
      await DeleteImage(found_user?.pfp)
    }

    await prisma.user_model.update({
      where:{
        id:String(userId)
      },
      data:{
        pfp:res,
        name:username,
        email:email,

      }
    })
  }catch(error){
    console.log(error)
    return {
      success:false,
      error:"Failed to update the profile!",
      message:null,
    }
  }
  revalidatePath("/profile","layout")
  redirect("/profile")
}

async function UploadImage(file: File) {
  try {
    const client = new S3Client({
      region: process.env.AWS_REGION!,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    })

    const { url, fields } = await createPresignedPost(client, {
      Bucket: process.env.AWS_BUCKET_NAME!,
      Key: `Profile_Pictures/${nanoid()}.${file.name.split(".").pop()}`,
        Conditions: [
            ["starts-with", "$Content-Type", "image/"],
          ],
    })

    const form = new FormData()
    Object.entries(fields).forEach(([field, value]) => form.append(field, value))
    form.append("file", file)

    await axios.post(url, form,{
       headers: { "Content-Type": "multipart/form-data" },
    })

    const fileUrl = `${url}${fields.key}`
    console.log("🔹 File available at:", fileUrl)

    return fileUrl
  } catch (error) {
    console.log(error)
  }
}


async function DeleteImage(key:string) {
  try {
    const client = new S3Client({
      region: process.env.AWS_REGION!,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    })

    const com = new DeleteObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME!,
      Key:key!,
    })

    await client.send(com)

    return true
  } catch (error) {
    console.log(error)
    return false;
  }
}