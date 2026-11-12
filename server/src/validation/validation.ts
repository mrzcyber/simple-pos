import {ZodType} from 'zod';

export class validation{
    static validate <T>(schema: ZodType<T>, data: unknown): T{
        return schema.parse(data);
    }
}