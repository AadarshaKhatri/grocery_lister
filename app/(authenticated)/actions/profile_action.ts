"use server"



import { getUserHouseID, getUserId } from "@/app/(not_authenticated)/action";
import prisma from "@/lib/prisma";
import { ActionState } from "@/lib/types";
import { UpdateScheam } from "@/lib/zod-schemas/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabase } from "@/lib/supbase";



export async function updateUserProfile(prevState:ActionState,formdata:FormData):Promise<ActionState>{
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
    let res;
    if(profile.size !== 0){
    res = await UploadImage(profile)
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
    }else{
      const found_user = await prisma.user_model.findUnique({
      where:{
        id:String(userId)
      }
    })

    await prisma.user_model.update({
      where:{
        id:found_user?.id
      },
      data:{
        name:username,
        email:email,

      }
    })
    }
      
    
  }catch{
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
    if (!file) {
      return null       
    }
    const fileName = `${Date.now()}_${file.name}`;

    // Upload to Supabase
    const { data, error } = await supabase.storage

      .from("profile_pic") // Ensure this bucket exists in Supabase
      .upload(`public/${fileName}`, file, {
        cacheControl: "3600",
        upsert: false,
        contentType:file.type
      });

      if (error) {
      return null
    }

    // Get public URL
    
    const url = supabase.storage.from("profile_pic").getPublicUrl(data.path);
    if (!url) {
      return null
    }
    return url.data.publicUrl
  } catch {
    return null
  
}

}

async function DeleteImage(key:string) {
try {
    // Ensure the image URL starts with the correct prefix and decode the URL
    const decodedImageUrl = decodeURIComponent(key);
    const imagePath = decodedImageUrl.split('/public/profile_pic/')[1];  // Extract the image path after /public/images/


    // Log the image path to verify it's correct
    if (!imagePath) {
      return false
    }

    // Try to remove the image from the storage bucket
    const { error } = await supabase.storage.from("profile_pic").remove([`${imagePath}`]);

    // Check if there is an error during the remove operation
    if (error) {
      return false
    }

    return true
  } catch {
    return false
  }
}




export async function house_leave(prevState:ActionState,formdata:FormData):Promise<ActionState>{
  try{
    const id = formdata.get('id') as string
    const house_id = await getUserHouseID()

    if(!id || !house_id){
      return{
        success:false,
        error:"Failed to get the data",
        message:null
      }
    }
    
    const found_user  = await prisma.user_model.findUnique({
      where:{
        id:String(id)
      }
    })


   

    if(!found_user){
      return{
        success:false,
        message:null,
        error:"User not found!"
      }
    }

    const house_grocery = await prisma.groceries.findMany({
      where:{
        house_id:house_id,
        status:"NOT_COMPLETED"
      }
    })

    const isMember = await prisma.home_Member.findFirst({
        where: {
          member_id: found_user.id,
          house_id: house_id,
        },
      })

      if (!isMember) {
        return {
          success: false,
          error: "User is not a member of this house",
          message: null,
        }
      }
    if (house_grocery.length !== 0){
      return{
        success:false,
        error:"Split out the remaining groceries. You cannot leave the house at this moment!",
        message:null
      }
    }

    await prisma.$transaction([
      prisma.home_Member.deleteMany({
        where:{
          member_id:id
        }
      }),

      prisma.user_model.update({
        where:{
          id:found_user.id,
        },
        data:{
          in_house:false,
          role:"NONMEMBER"
        }
      })

    ])

  }catch{
    return{
      success:false,
      error:"Failed to leave the house",
      message:null
    }
  }
  revalidatePath("/dashboard","page")
  redirect("/dashboard")
}