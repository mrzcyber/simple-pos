import type {createCategoryRequest,showCategoryRequest,updateCategoryRequest,deleteCategoryRequest} from '../model/category.model.js'
import { categoryResponse } from '../model/category.model.js'
import { validation } from '../validation/validation.js'
import { categoryValidation } from '../validation/category.validation.js'
import { db } from '../db/index.js'
import { categories, products } from '../db/schema.js'
import { ResponseError } from '../error/response.error.js'
import { eq } from 'drizzle-orm'

export class categoryService{
    
    static async create(request: createCategoryRequest): Promise <categoryResponse> {
        const createRequest = validation.validate(categoryValidation.CREATE, request)
        const [ category ] = await db.insert(categories).values(createRequest).returning()

        if(!category){
             throw new ResponseError(500, 'Failed to create brand');
        }

        return categoryResponse(category);
    }

    static async get(): Promise <categoryResponse[]> {
        const result = await db.select().from(categories)

        return result.map(categoryResponse)
    }

    static async show(request: showCategoryRequest): Promise <categoryResponse> {
        const showRequest = validation.validate(categoryValidation.SHOW, request)
        const [ category ] = await db.select().from(products).where(eq(products.categoryId, showRequest.id))

        if(!category){
            throw new ResponseError(404, 'Category not found');
        }

        return categoryResponse(category);
    }

    static async update(request: updateCategoryRequest): Promise <categoryResponse> {
        const updateRequest = validation.validate(categoryValidation.UPDATE, request)
        const [ category ] = await db.update(categories).set(updateRequest).where(eq(categories.id, updateRequest.id)).returning()

        if(!category){
            throw new ResponseError(404, 'Category not found');
        }

        return categoryResponse(category);
    }

    static async delete(request: deleteCategoryRequest): Promise <void> {
        const deleteRequest = validation.validate(categoryValidation.DELETE, request)
        const result = await db.delete(categories).where(eq(categories.id, deleteRequest.id))

        if(result.rowCount === 0){
            throw new ResponseError(404, 'Category not found');
        }
    }
}