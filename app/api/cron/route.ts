
import { deleteOldGrocery } from "@/app/(authenticated)/actions/grocery_action"
import { NextResponse } from "next/server"


export async function GET(){
  
  await deleteOldGrocery()

  return NextResponse.json({
    status:200
  })
}