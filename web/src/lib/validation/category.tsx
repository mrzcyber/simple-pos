import * as z from "zod"

export const CategorySchema = z.object({
    name: z.string().min(1, "category is required")
})

export type CategoryInput = z.infer<typeof CategorySchema>
