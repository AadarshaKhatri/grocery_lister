import { getUserHouseID } from "@/app/(not_authenticated)/session"
import prisma from "@/lib/prisma"

export async function createSplitGroceries(
  groceries_id: string,
  bought_by: string,
  price: number
) {
  console.log("Create Split Groceries Hit!")
  try {
    const house_id = await getUserHouseID()

    if (!groceries_id || !bought_by || price == null || !house_id) {
      return {
        success: false,
        error: "Missing required data.",
        message: null,
      }
    }

    const members = await prisma.home_Member.findMany({
      where: { house_id },
      include: { member: true }
    })

    if (members.length === 0) {
      return {
        success: false,
        error: "No members found in the house.",
        message: null,
      }
    }

    // Calculate equal split
    const shareAmount = Math.round(price / members.length)

    // Prepare split rows
    const splitRows = members.map((member) => ({
      groc_id: groceries_id,
      user_id: member.member_id,   
      share_amount: shareAmount,
      paid_amount: member.member_id === bought_by ? price : 0, // Buyer paid full amount
    }))

    // Insert all splits
    await prisma.splits.createMany({ data: splitRows })

    return {
      success: true,
      error: null,
      message: "Splits created successfully."
    }

  } catch (error) {
    console.log(error)
    return {
      success: false,
      error: "Failed to create splits.",
      message: null,
    }
  }
}
