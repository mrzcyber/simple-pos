import type {Brand} from '../db/schema.js';

export type brandResponse = {
    id: number;
    name: string;
};

export type createBrandRequest = {
    name: string;
};

export type showBrandRequest = {
    id: number;
};

export type updateBrandRequest = {
    id: number;
    name: string;
};

export type deleteBrandRequest = {
    id: number;
};

export function tobrandResponse(brand: Brand): brandResponse {
    return {
        id: brand.id,
        name: brand.name,
    };
    }
