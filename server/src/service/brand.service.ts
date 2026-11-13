import type {brandResponse, createBrandRequest,
deleteBrandRequest,showBrandRequest, updateBrandRequest} from '../model/brand.model.js';
import {tobrandResponse} from '../model/brand.model.js';
import {validation} from '../validation/validation.js';
import {brandValidation} from '../validation/brand.validation.js'
import {db} from '../db/index.js'
import {brands, products} from '../db/schema.js'
import { ResponseError } from '../error/response.error.js';
import { eq } from 'drizzle-orm';

export class brandService {
    static async create (request: createBrandRequest): Promise <brandResponse> {
        const createRequest = validation.validate(brandValidation.CREATE, request);
        const [brand] = await db.insert(brands).values(createRequest).returning();

        if (!brand) {
            throw new ResponseError(500, 'Failed to create brand');
            }
            
        return tobrandResponse(brand);
    }

    static async get (): Promise <brandResponse[]> {
        const result = await db.select().from(brands);

        return result.map(tobrandResponse);
    }

    static async show (request: showBrandRequest): Promise <brandResponse> {
        const showRequest = validation.validate(brandValidation.SHOW, request);
        const[brand] = await db.select().from(products).where(eq(products.brandId, showRequest.id));

        if (!brand) {
            throw new ResponseError(404, 'Brand not found');
        }

        return tobrandResponse(brand);
    }

    static async update (request: updateBrandRequest): Promise <brandResponse> {
        const updateRequest = validation.validate(brandValidation.UPDATE, request);
        const [brand] = await db.update(brands).set(updateRequest).where(eq(brands.id, updateRequest.id)).returning();

        if (!brand) {
            throw new ResponseError(404, 'Brand not found');
        }

        return tobrandResponse(brand);
    }

    static async delete (request: deleteBrandRequest): Promise <void> {
        const deleteRequest = validation.validate(brandValidation.DELETE, request);
        const result = await db.delete(brands).where(eq(brands.id, deleteRequest.id));

        if (result.rowCount === 0) {
            throw new ResponseError(404, 'Brand not found');
        }

    }

}