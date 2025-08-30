import z from "zod";

export const GroceriesSchema = z.object({
  shop_name:z.string(),
  price:z.int().min(1,"Price must be greater thatn $1"),
  month:z.string(),
  status:z.string(),
  buyer_id:z.uuid(),
})

