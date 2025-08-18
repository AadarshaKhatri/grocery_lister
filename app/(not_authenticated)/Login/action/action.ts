import { ActionState } from "@/lib/types"

export const LoginUser = (prevstate:ActionState,fromdata:FormData)=>{
  console.log("Form Data:",fromdata)
  try{
    const login_form = 

  }catch(error){
    return { 
      message : "Failed to Log In!",
      error:error,
      success:false,
    
    }
  }


}