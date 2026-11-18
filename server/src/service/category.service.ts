import type {categoryResponse, createCategoryRequest,updateCategoryRequest} from '../model/category.model.js'
import {tocategoryResponse } from '../model/category.model.js'
import { validation } from '../validation/validation.js'
import { categoryValidation } from '../validation/category.validation.js'
import { db } from '../db/index.js'
import { categories, products } from '../db/schema.js'
import { ResponseError } from '../error/response.error.js'
import { count, eq } from 'drizzle-orm'
import { idValidation } from '../validation/id.validation.js'

export class categoryService{
    
    static async create(request: createCategoryRequest): Promise <categoryResponse> {
        const createRequest = validation.validate(categoryValidation.CREATE, request)
        const [ category ] = await db.insert(categories).values(createRequest).returning()

        if(!category){
             throw new ResponseError(500, 'Failed to create brand');
        }

        return tocategoryResponse(category);
    }

    static async get(): Promise <categoryResponse[]> {
        const result = await db.select().from(categories)

        return result.map(tocategoryResponse)
    }

    static async show(id: string): Promise <categoryResponse> {
        const validatedId = validation.validate(idValidation.ID, id);
        const [ category ] = await db.select().from(categories).where(eq(categories.id, validatedId))

        if(!category){
            throw new ResponseError(404, 'Category not found');
        }

        return tocategoryResponse(category);
    }

    static async update(id:string, request: updateCategoryRequest): Promise <categoryResponse> {
        const updateRequest = validation.validate(categoryValidation.UPDATE, request)
        const validatedId = validation.validate(idValidation.ID, id);
        const [ category ] = await db.update(categories).set(updateRequest).where(eq(categories.id, validatedId)).returning()

        if(!category){
            throw new ResponseError(404, 'Category not found');
        }

        return tocategoryResponse(category);
    }

    static async delete(id: string): Promise <void> {
        const validatedId = validation.validate(idValidation.ID, id);

        const [row] = await db 
        .select({total: count()})
        .from(products)
        .where(eq(products.categoryId, validatedId));
        
        const total = Number(row?.total)

        if (total > 0) {
            throw new ResponseError(409, 'Category still has products');
        }

        const result = await db.delete(categories).where(eq(categories.id, validatedId))

        if(result.rowCount === 0){
            throw new ResponseError(404, 'Category not found');
        }
    }
}