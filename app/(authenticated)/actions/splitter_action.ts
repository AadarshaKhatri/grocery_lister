import { ActionState } from "@/lib/types"



export async function createSplit(prevState:ActionState,formdata:FormData){
  console.log("Create Split : ",formdata)
  try{

  }catch(error){
    console.log(error)
    return {
      success:false,
      error:"Failed to create the split",
      message:null
    }
  }
}