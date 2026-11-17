import {z} from 'zod';

export class productValidation{
    static readonly CREATE = z.object({
        name: z.string().min(1),
        price: z.coerce.number().positive(),
        description: z.string().min(1),
        categoryId: z.coerce.number().int().positive(),
        brandId: z.coerce.number().int().positive(),
    });


    static readonly UPDATE = productValidation.CREATE.partial()


    static readonly SEARCH = z.object({
        name: z.string().min(1).optional(),
        page: z.coerce.number().int().min(1).default(1),
        size: z.coerce.number().int().min(1).max(100).default(10),
    });

}