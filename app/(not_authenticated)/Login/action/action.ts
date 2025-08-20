import { verify_password } from "@/lib/hasher"
import prisma from "@/lib/prisma"
import { ActionState } from "@/lib/types"
import { LogInSchema } from "@/lib/zod-schemas/auth"
import { createSession, deleteSession } from "../../session"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"





export const  LoginUser = async (prevstate:ActionState,formdata:FormData)=>{
  // Printing the Form Data
  console.log("Form Data:",formdata) 
 
  try{
    //Validating the Inputs
    const login_form = LogInSchema.safeParse({
      email:formdata.get("username") as string,
      password:formdata.get("password") as string,
    })

    //Checking the Validation
    if (!login_form.success){
      return{
        success:false,
        messsage:"Username or Password is incorrect!",
        error:login_form.error.format().username || login_form.error.format().password
      }
    }
     
    //Check for user if it exists in the database
    const FoundUser = await prisma.user_model.findUnique({
      where:{
        username:formdata.get("username") as string,
      }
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
    if(isPasswordMatch){
      await createSession(Number(FoundUser.id),String(FoundUser.role))
    }else{
      return {
        success:false,
        error:null,
        message:"Incorrect Username or Password!"
      }
    }
  }catch(error){
    return { 
      message : "Failed to Log In!",
      error:error,
      success:false,
    
    }
  }
  revalidatePath("/","layout") // Re-Caches the whole appllicatiion and updates if any data added
  redirect("/dashboard") //redirectes us to dashboard page
  


}

export const LogoutUser = async()=>{
  console.log("Log Out Form Hit!")
  try{
    await deleteSession()
  }catch(error){
    return { 
      success:false,
      error:error,
      message:"Failed to Log Out!"

    }
  }
  revalidatePath("/","layout")
  redirect("/login")
}