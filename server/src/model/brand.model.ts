import type {Brand} from '../db/schema.js';

export type brandResponse = {
    id: number;
    name: string;
};

export type createBrandRequest = {
    name: string;
};


export type updateBrandRequest = {
    id: string;
    name: string;
};


export function tobrandResponse(brand: Brand): brandResponse {
    return {
        id: brand.id,
        name: brand.name,
    };
    }
