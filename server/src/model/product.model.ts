import type {Product} from '../db/schema.js';
import {z} from "zod"
import { productValidation } from '../validation/product.validation.js';

export type productResponse = {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    brandId: number;
    categoryId: number;
};

export type createProductRequest = z.infer<typeof productValidation.CREATE>


export type updateProductRequest = z.infer<typeof productValidation.UPDATE>



export function toproductResponse(product: Product): productResponse {
    return {
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        image: product.image,
        brandId: product.brandId,
        categoryId: product.categoryId,
    };
}