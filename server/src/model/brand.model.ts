import type {Brand} from '../db/schema.js';
import {z} from "zod"
import { brandValidation } from '../validation/brand.validation.js';

export type brandResponse = {
    id: number;
    name: string;
};

export type createBrandRequest = z.infer <typeof brandValidation.CREATE >


export type updateBrandRequest = z.infer <typeof brandValidation.UPDATE>


export function tobrandResponse(brand: Brand): brandResponse {
    return {
        id: brand.id,
        name: brand.name,
    };
    }
