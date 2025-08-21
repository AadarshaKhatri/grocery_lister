export type ActionState = {
  message:string | string[] | null | undefined;
  error:string | null | undefined | string[] 
  success:boolean;
}

export const InitalActionState : ActionState = {
  success:false,
  message:null,
  error:null,
}

export type ErrorType = {
  message:string,
}