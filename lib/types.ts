export type ActionState = {
  message:string | string[] | null | undefined;
  error:string | null | undefined | string[]
  success:boolean;
}