import type {Category} from '../db/schema.js';

export type categoryResponse = {
    id: number;
    name: string;
};

export type createCategoryRequest = {
    name: string;
};


export type updateCategoryRequest = {
    id: string;
    name: string;
};


export function tocategoryResponse(category: Category): categoryResponse {
    return {
        id: category.id,
        name: category.name,
    };
}