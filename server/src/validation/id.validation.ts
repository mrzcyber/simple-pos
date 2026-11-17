import {z} from "zod"

export class idValidation{
 
    static readonly ID = z.coerce.number().int().positive()

}