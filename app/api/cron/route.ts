
import { deleteOldGrocery, deleteOldReceipt } from "@/app/(authenticated)/actions/grocery_action"
import { NextResponse } from "next/server"


export async function GET(){
  
  await deleteOldGrocery()
  await deleteOldReceipt()
  
  return NextResponse.json({
    status:200
  })
}