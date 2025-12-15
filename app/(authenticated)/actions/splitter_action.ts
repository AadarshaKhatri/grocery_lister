"use server";



import { getUserHouseID } from "@/app/(not_authenticated)/action";
import prisma from "@/lib/prisma";
import { ActionState, Groceries, HomeMember, Splits} from "@/lib/types";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// interface memeber_types {
//   id: string;
//   house_id: string;
//   member_id: string;
//   joined_at: Date;
//   member?: {
//     id: string;
//       name: string;
//       email: string;
//       role: string;
//       in_house: boolean;
//       password: string;
//       pfp?: string | null;
//       createdAt: Date;
//       updatedAt: Date;
//   };
// }

// interface groceries_tpyes {
//     id: string;
//     shop_name: string;
//     month?: string | null;
//     price: number;
//     buyer_id: string;
//     status: string;
//     created_At: Date;
// }

// interface splits_types{
//   id: string;
//   user_id: string;
//   groc_id: string;
//   share_amount: number;
//   paid_amount: number;
//   created_at: Date;

//   user:{
//     id: string;
//       name: string;
//       email: string;
//       role: string;
//       in_house: boolean;
//       password: string;
//       pfp?: string | null;
//       createdAt: Date;
//       updatedAt: Date;
//   },
//   groc:{
//       id: string;
//       shop_name: string;
//       month?: string | null;
//       price: number;
//       buyer_id: string;
//       status: string;
//       created_At: Date;
//   }
// }

type ExtendedClient = typeof prisma;

export type PrismaTransactionClient = Omit<
  ExtendedClient, 
  '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'
>;


export async function createSplitGroceries(
  groceries_id: string,
  bought_by: string,
  price: number
) {
  console.log("Create Split Groceries Hit!");
  try {
    const house_id = await getUserHouseID();

    if (!groceries_id || !bought_by || price == null || !house_id) {
      return {
        success: false,
        error: "Missing required data.",
        message: null,
      };
    }

    const members : HomeMember[] = await prisma.home_Member.findMany({
      where: { house_id },
      include: { member: true },
    });

    if (members.length === 0) {
      return {
        success: false,
        error: "No members found in the house.",
        message: null,
      };
    }

    // Calculate equal split
    const shareAmount = Math.round(price / members.length);

    // Prepare split rows
    const splitRows = members.map((member : HomeMember) => ({
      groc_id: groceries_id,
      user_id: member.member_id,
      share_amount: shareAmount,
      paid_amount: member.member_id === bought_by ? price : 0, // Buyer paid full amount
    }));

    // Insert all splits
    await prisma.splits.createMany({ data: splitRows });

    return {
      success: true,
      error: null,
      message: "Splits created successfully.",
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      error: "Failed to create splits.",
      message: null,
    };
  }
}

export async function createReceipt(
  prevState: ActionState,
  formdata: FormData
): Promise<ActionState> {

  console.log("Form Data", formdata);
  try {
    // Getting the house_id
    const house_id = await getUserHouseID();
    if (!house_id) {
      return {
        success: false,
        error: "Failed to get the house_id",
        message: null,
      };
    }
    //Getting the House_Members
    const house_member = await prisma.home_Member.findMany({
      where: {
        house_id: house_id,
      },
    });

    //Getting the Groceries of the house
    const groceries : Groceries[]  = await prisma.groceries.findMany({
      where: {
        house_id: house_id,
        status: "NOT_COMPLETED",
      },
    });

    if (groceries.length <= 5) {
      return {
        success: false,
        error: "You need at least 5 groceries before you can split them.",
        message: null,
      };
    }

    const groc_id_list = groceries.map((g : Groceries) => g.id);
    const splits : Splits[] = await prisma.splits.findMany({
      where: {
        groc_id: {
          in: groc_id_list,
        },
      },
      include: {
        user: true,
        groc: true,
      },
    });
    const userTotals = splits.reduce((acc : Record<string, {
                                          user_id: string;
                                          totalPaid: number;
                                          totalShare: number;
                                          balance: number;
                                        }>
                                            , split :Splits) => {
      const userId = split.user_id;
      if (!acc[userId]) {
        acc[userId] = {
          user_id: userId,
          totalPaid: 0,
          totalShare: 0,
          balance: 0,
        };
      }

      acc[userId].totalPaid += split.paid_amount;
      acc[userId].totalShare += split.share_amount;
      acc[userId].balance = acc[userId].totalPaid - acc[userId].totalShare;

      return acc;
    }, {} as Record<string, { user_id: string; totalPaid: number; totalShare: number; balance: number }>);

    const receipt_object = Object.values(userTotals);

  const total = groceries.reduce((total, groc) => {
      return groc.price + total;
    }, 0);

    const payment_flow = Object.values(generatePayments(receipt_object));

    async function runTranscation(){
    await prisma.$transaction(async (tx :PrismaTransactionClient)=>{

      const new_receipt = await tx.receipt.create({
          data: {
            total_amount: total,
            split_amount: Number(total / house_member.length),
            house:{
              connect:{
                id:String(house_id),
              }
            }
        },
      })

      
      await Promise.all(
        receipt_object.map(member=> tx.receipt_members.create({
            data: {
          user: {
            connect: {
              id: member.user_id,
            },
          },
          receipt: {
            connect: {
              id: new_receipt.id,
            },
          },
          amount_spent: member.totalPaid,
          shared_owned: member.totalShare,
          net_balance: member.balance,
        },
        }))
      )
       
      await Promise.all(
        payment_flow.map(user=>tx.payment_flows.create({
          data: {
            receipt: {
              connect: {
                id: new_receipt.id,
              },
            },
            from_user: {
              connect: {
                id: user.from,
              },
            },
            to_user: {
              connect: {
                id: user.to,
              },
            },
            amount: user.amount,
          },
        }))
      )

      await tx.groceries.updateMany({
        where: {
          id: {
            in: groc_id_list,
          },
        },
        data: {
          status: "COMPLETED",
        },
      });
    })
  }
  await runTranscation()

  } catch (error) {
    console.log(error);
    return {
      message: null,
      success: false,
      error: "Failed to createReceipt",
    };
  }
  revalidatePath("/dashboard","layout")
  redirect("/dashboard")
}

function generatePayments(
  users: Array<{
    user_id: string;
    balance: number;
    totalPaid: number;
    totalShare: number;
  }>
) {
  const debtors = [];
  const creditors = [];

  for (const u of users) {
    if (u.balance > 0) {
      creditors.push({ user_id: u.user_id, amount: u.balance });
    } else if (u.balance < 0) {
      debtors.push({ user_id: u.user_id, amount: -u.balance }); // convert to positive for easier math
    }
  }

  const payments = [];

  let i = 0; // debtor index
  let j = 0; // creditor index

  // Making sure debtors and creditors exists
  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];

    const amount = Math.min(debtor.amount, creditor.amount);

    payments.push({
      from: debtor.user_id,
      to: creditor.user_id,
      amount,
    });

    debtor.amount -= amount;
    creditor.amount -= amount;

    if (debtor.amount === 0) i++;
    if (creditor.amount === 0) j++;
  }

  return payments;
}

