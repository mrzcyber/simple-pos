import type {Category} from '../db/schema.js';
import {z} from 'zod'
import { categoryValidation } from '../validation/category.validation.js';

export type categoryResponse = {
    id: number;
    name: string;
};

export type createCategoryRequest = z.infer <typeof categoryValidation.CREATE>


export type updateCategoryRequest = z.infer <typeof categoryValidation.UPDATE>


export function tocategoryResponse(category: Category): categoryResponse {
    return {
        id: category.id,
        name: category.name,
    };
}