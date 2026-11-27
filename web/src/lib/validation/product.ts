import * as z from "zod"

export const ProductSchema = z.object({
    name: z.string().min(1,"name is required"),
    description: z.string().min(1,'describtion is required'),
    price: z.number().min(0),
    image: z
    .instanceof(File, { message: "please select image" })
    .refine((f) => f.size <= 2 * 1024 * 1024, "Max 2MB")
    .refine(
      (f) => ["image/jpeg", "image/png", "image/webp"].includes(f.type),
      "Format should JPG, PNG, or WEBP"
    ),
    brandId: z.number().min(1,"brand is required"),
    categoryId: z.number().min(1,"category is required")
})
export const EditProductSchema = ProductSchema.partial({ image: true })

export type ProductInput = z.infer<typeof ProductSchema>
export type EditProductInput = z.infer<typeof EditProductSchema>
