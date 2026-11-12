import {z} from 'zod';

export class categoryValidation{
    static readonly CREATE = z.object({
        name: z.string().min(1),
    });

    static readonly SHOW = z.object({
        id: z.coerce.number().int().positive(),
    });

    static readonly UPDATE = z.object({
        id: z.coerce.number().int().positive(),
        name: z.string().min(1),
    });

    static readonly DELETE = z.object({
        id: z.coerce.number().int().positive(),
    });

}
