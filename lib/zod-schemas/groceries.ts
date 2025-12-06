import z from "zod";

export const GroceriesSchema = z.object({
  shop_name:z.string(),
  price:z.float32().min(1,"Price must be greater thatn $1"),
  month:z.string(),
  buyer_id:z.uuid(),
  house_id:z.uuid(),
})

