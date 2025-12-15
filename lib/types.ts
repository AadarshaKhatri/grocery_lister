
export type ActionState = {
  message:string | string[] | null | undefined;
  error:string | null | undefined | string[] 
  success:boolean | undefined;
}

export const InitalActionState : ActionState = {
  success:undefined,
  message:null,
  error:null,
}

export type ErrorType = {
  message:string,
}

// ==========================
// Enums
// ==========================
export enum UserRoles {
  MEMBER = "MEMBER",
  NONMEMBER = "NONMEMBER",
  ADMIN = "ADMIN",
}

export enum Split_Status {
  NOT_COMPLETED = "NOT_COMPLETED",
  COMPLETED = "COMPLETED",
}

// ==========================
// Models
// ==========================

export interface UserModel {
  id: string;
  name: string;
  email: string;
  // role: UserRoles;
  role:string,
  in_house: boolean;
  password: string;
  pfp?: string | null;
  createdAt: Date;
  updatedAt: Date;

  // Relations
  Home?: Home[];
  member?: HomeMember[];
  buyer?: Groceries[];
  splits?: Splits[];
  InvitationSent?: Invitation[];
  InvitationReceived?: Invitation[];
}

export interface Home {
  id: string;
  name: string;
  admin_id: string;
  created: Date;

  // Relations
  admin?: UserModel;
  members?: HomeMember[];
  Invitation?: Invitation[];
}

export interface Invitation {
  id: string;
  house_id: string;
  sender_id: string;
  reciver_id: string;
  createdAt: Date
  tpye:string,
  // Relations
  house?: Home;
  sender?: UserModel;
  reciever?: UserModel;
 
}

export interface HomeMember {
  id: string;
  house_id: string;
  member_id: string;
  joined_at: Date;

  // Relations
  house?: Home;
  member?: UserModel;
}

export interface Groceries {
  id: string;
  shop_name: string;
  month?: string | null;
  price: number;
  buyer_id: string;
  // status: Split_Status;
  status:string,
  created_At: Date;

  // Relations
  bought_by?: UserModel;
  splits?: Splits[];
}

export interface Splits {
  id: string;
  user_id: string;
  groc_id: string;
  share_amount: number;
  paid_amount: number;
  created_at: Date;

  // Relations
  user?: UserModel;
  groc?: Groceries;
}



export interface Receipt {
  id: string;
  total_amount:number;
  split_amount: number;
  house:Home;
  receipt_members:Receipt_members[];
  payment_flows:Payment_flows[];
  created_at: Date;



}

export interface Receipt_members {
  id: string;
  receipt? : Receipt;
  user: UserModel;
  amount_spent : number;
  shared_owned: number;
  net_balance:number;
  createdAt : Date;
}

export interface Payment_flows {
  id:string;
  receipt?: Receipt;
  from_user? :UserModel;
  to_user?: UserModel;
  amount: number,
  createdAt: Date;
}