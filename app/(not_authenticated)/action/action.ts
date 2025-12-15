"use server"



import { hash_password, verify_password } from "@/lib/hasher"
import { ActionState } from "@/lib/types"
import { LogInSchema, SignUpSchema } from "@/lib/zod-schemas/auth"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { createSession, deleteSession } from "../session"
import prisma from "@/lib/prisma"





export const LoginUser = async (
  prevstate: ActionState,
  formdata: FormData
): Promise<ActionState> => {
  try {
    const username = formdata.get("username") as string
    const password = formdata.get("password") as string

    if (!username || !password) {
      return { success: false, message: null, error: "All fields are required!" }
    }

    const login_form = LogInSchema.safeParse({ username, password })
    if (!login_form.success) {
      return {
        success: false,
        message: null,
        error: login_form.error.issues.map(e => e.message).join(", "), // flatten
      }
    }

    const FoundUser = await prisma.user_model.findUnique({
      where: { name: username },
    })

    if (!FoundUser) {
      return { success: false, message: null, error: "User not found!" }
    }

    if (typeof password !== "string") {
      return { success: false, message: null, error: "Invalid password type!" }
    }

    const isPasswordMatch = await verify_password(
      password,
      String(FoundUser.password)
    )

    if (!isPasswordMatch) {
      return { success: false, message: null, error: "Incorrect username or password!" }
    }

    await createSession(FoundUser.id, FoundUser.role)

  } catch (err) {
    console.error(err)
    return { success: false, message: null, error: "Failed to log in" }
  }
  revalidatePath("/", "layout")
  redirect("/dashboard")
}


export async function LogoutUser(){
  await deleteSession();
  revalidatePath("/","layout");
  redirect("/login");
}

export const RegisterUser = async(prevstate:ActionState,formdata:FormData)  : Promise<ActionState>=>{
  console.log("Form Data:",formdata) 
  try{
    let newUser;
    const admin = formdata.get("admin") as string
    const email = formdata.get("email") as string
    const password = formdata.get("password") as string
    const username = formdata.get("username") as string

    if(!email || !password || !username){
      return { 
        success:false,
        message:null,
        error:"All fields are required!"
      }
    }
    const RegisterData = SignUpSchema.safeParse({
      email:formdata.get("email") as string,
      password:formdata.get("password") as string,
      // address:formdata.get("address") as string,
      // profile_pic:formdata.get("profile_pic") as File,
      username:formdata.get("username") as string,
    })

    if(!RegisterData.success ){
      return {
        success:false,
        error:"Failed to Register User!", 
        message:null,
      }
    }
    const FoundUser = await prisma.user_model.findFirst({
      where:{
        OR:[
          {email:email},
          {name:username}
        ],
      }
    })
    if(FoundUser){
      return {
        success:false,
        error:"User Already Exists!",
        message:null
      }
    }
    
    const hashed_password = await hash_password(formdata.get("password") as string)
    console.log(hashed_password)
    if(admin === null){
       newUser = await prisma.user_model.create({
          data:{
            email:email,
            password:hashed_password,
            name:username,
          }
        })
    }else{
       newUser = await prisma.user_model.create({
          data:{
            role:"ADMIN",
            email:email,
            password:hashed_password,
            name:username,
          }
        })

    }
    if(!newUser){
      return { 
        success:false,
        error:"Failed to Create Account!",
        message:null
      }
    }else{
      await createSession(newUser.id,newUser.role)
      return{
        success:true,
        message:"Logging In... Please Wait!",
        error:null,
      }
    }
    }catch(error: unknown) {
    console.error("RegisterUser error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Internal Server Error",
      message: null
    };
  }
  
}

// export async function UpdateUserProfile(prevstate:ActionState,formdata:FormData):Promsie<ActionState>{
//   console.log("Form Data for Update:",formdata)
//   try{
    
//   }catch(error){
//     console.log(error)
//     return {
//       success:false,
//       error:"Failed to Update the User Profile!",
//       message:null
//     }
//   }
// }

