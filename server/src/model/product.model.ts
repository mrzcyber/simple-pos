import type {Brand, Category, Product} from '../db/schema.js';
import {z} from "zod"
import { productValidation } from '../validation/product.validation.js';

export type productResponse = {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    brand: { id: number; name: string };
    category: { id: number; name: string };
};

type productWithRelations = {
    products: Product
    brands: Brand
    categories: Category
}

export type createProductRequest = z.infer<typeof productValidation.CREATE>


export type updateProductRequest = z.infer<typeof productValidation.UPDATE>



export function toproductResponse(p: productWithRelations): productResponse {
    return {
        id: p.products.id,
        name: p.products.name,
        description: p.products.description,
        price: p.products.price,
        image: `uploads/${p.products.image}`,
        brand: { id: p.brands.id, name: p.brands.name },
        category: { id: p.categories.id, name: p.categories.name },
    };
}