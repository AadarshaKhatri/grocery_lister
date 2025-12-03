//Creaete the zod for login or signup
import z from "zod"

export const LogInSchema = z.object({
  username:z.string(),
  password:z.string().min(2,"Password must be atleast 2 characters!")
})

export const UpdateScheam = z.object({
  username:z.string(),
  email:z.email(),
})


export const SignUpSchema = z.object({
  username:z.string(),
  password:z.string().min(2,"Passwor must be atleast 2 characters").max(16,"Password must be lesst than 8 characters"),
  email:z.email(),
  // address:z.string().min(2,"Please enter a valid address"),
  // profile_pic:z.file().min(100*1024*1024), //Minimum size of 100 MBs
  // role:z.string(),
  // Add more here for creating the users 
})

