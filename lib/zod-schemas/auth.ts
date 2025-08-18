//Creaete the zod for login or signup
import z from "zod"

export const LogInSchema = z.object({
  username:z.string(),
  password:z.string().min(2,"Password must be atleast 2 characters!")
})

export const SignUpSchema = z.object({
  username:z.string(),
  password:z.string().min(2,"Passwor must be atleast 2 characters").max(16,"Password must be lesst than 8 characters"),
  mail:z.email(),
})

