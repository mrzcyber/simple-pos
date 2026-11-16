import type {Product} from '../db/schema.js';

export type productResponse = {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    brandId: number;
    categoryId: number;
};

export type createProductRequest = {
    name: string;
    description: string;
    price: number;
    image: string;
    brandId: number;
    categoryId: number;
};


export type updateProductRequest = {
    id: string;
    name?: string;
    description?: string;
    price?: number;
    image?: string;
    brandId?: number;
    categoryId?: number;
};


export type searchProductRequest = {
    name?: string;
    page?: number;
    size?: number;
};

export function productResponse(product: Product): productResponse {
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