import {z} from 'zod';

export class productValidation{
    static readonly CREATE = z.object({
        name: z.string().min(1),
        price: z.coerce.number().positive(),
        description: z.string().min(1),
        categoryId: z.coerce.number().int().positive(),
        brandId: z.coerce.number().int().positive(),
    });

    static readonly SHOW = z.object({
        id: z.coerce.number().int().positive(),
    });

    static readonly UPDATE = z.object({
        id: z.coerce.number().int().positive(),
        name: z.string().min(1),
        price: z.coerce.number().positive(),
        description: z.string().min(1),
        categoryId: z.coerce.number().int().positive(),
        brandId: z.coerce.number().int().positive(),
    });

    static readonly DELETE = z.object({
        id: z.coerce.number().int().positive(),
    });

    static readonly SEARCH = z.object({
        name: z.string().min(1).optional(),
        page: z.coerce.number().int().min(1).default(1),
        size: z.coerce.number().int().min(1).max(100).default(1),
    });

}