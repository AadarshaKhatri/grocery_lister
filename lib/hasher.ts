import bcrypt from "bcryptjs"


export async function hash_password(password:string) : Promise<string>{
  const new_password = await bcrypt.hash(password,14)
  return new_password
}

export async function verify_password(input_password:string, hashed_password : string) : Promise<boolean> {

  const result = await bcrypt.compare(input_password,hashed_password)
  return result
  
}


