import * as z from "zod"

export const BrandSchema = z.object({
    name: z.string().min(1, "brand is required")
})

export type BrandInput = z.infer<typeof BrandSchema>
