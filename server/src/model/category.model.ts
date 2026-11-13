import type {Category} from '../db/schema.js';

export type categoryResponse = {
    id: number;
    name: string;
};

export type createCategoryRequest = {
    name: string;
};

export type showCategoryRequest = {
    id: number;
};

export type updateCategoryRequest = {
    id: number;
    name: string;
};

export type deleteCategoryRequest = {
    id: number;
};

export function categoryResponse(category: Category): categoryResponse {
    return {
        id: category.id,
        name: category.name,
    };
}