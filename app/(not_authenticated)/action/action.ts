"use server"

import { hash_password, verify_password } from "@/lib/hasher"
import { ActionState } from "@/lib/types"
import { LogInSchema, SignUpSchema } from "@/lib/zod-schemas/auth"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { createSession, deleteSession } from "../session"
import prisma from "@/lib/prisma"





export const  LoginUser = async (prevstate:ActionState,formdata:FormData) : Promise<ActionState>=>{
  // Printing the Form Data
  console.log("Form Data:",formdata) 
  
  try{
    const username = formdata.get("username") as string
    const password = formdata.get("password") as string

    if(!username || !password){
      return {
        success:false,
        error:"All Fields are required!",
        message:null
        
      }
    }
    //Validating the Inputs
    const login_form = LogInSchema.safeParse({
      username:username,
      password:password,
    })

    //Checking the Validation
    if (!login_form.success){
      return{
        success:false,
        message:null,
        error:login_form.error.issues.map(e=>e.message)
      }
    }
     
    //Check for user if it exists in the database
    const FoundUser = await prisma.user_model.findUnique({
      where:{
        name:username,
      },
    })

    //When there is no user in the database
    if(!FoundUser){
      return {
        success:false,
        message:"User not Found!",
        error:null
      }
    }
    
    //Changing the type of formdata.get("password") into string only
    const rawPassword = formdata.get("password");

    if (typeof rawPassword !== "string") {
      return {
        success: false,
        error: null,
        message: "Invalid password type!",
      };
    }

    //Comparing the input password and the hashed password
    const isPasswordMatch =await  verify_password(rawPassword,String(FoundUser.password))


    //If the condition is true then we create the session so that the user can log in
    console.log(FoundUser)
    if(isPasswordMatch){
      await createSession(FoundUser.id,FoundUser.role)
    }else{
      return {
        success:false,
        error:null,
        message:"Incorrect Username or Password!"
      }
    }
  }catch(error){
    console.log(error)
    return { 
      message : null,
      error:"Failed to Log In",
      success:false,
    
    }
  }
  revalidatePath("/","layout") // Re-Caches the whole appllicatiion and updates if any data added
  redirect("/dashboard") //redirectes us to dashboard page
  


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
    const FoundUser = await prisma.user_model.findUnique({
      where:{
        email:email,
        
      }
    })
    if(FoundUser !== null){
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

