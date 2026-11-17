import {z} from 'zod';

export class categoryValidation{
    static readonly CREATE = z.object({
        name: z.string().min(1),
    });


    static readonly UPDATE = z.object({

        name: z.string().min(1),
    });


}
