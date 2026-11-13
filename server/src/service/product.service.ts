import type { createProductRequest, showProductRequest } from "../model/product.mode.js";
import { productResponse } from "../model/product.mode.js";
import { validation } from "../validation/validation.js";
import { productValidation } from "../validation/product.validation.js";
import { ResponseError } from "../error/response.error.js";
import { products } from "../db/schema.js";
import { db } from "../db/index.js";
import { eq } from "drizzle-orm";
import fs from "fs/promises";
import path from "path";

export class productService {

    static async create(image: string, request: createProductRequest): Promise<productResponse> {
        const createRequest = validation.validate(productValidation.CREATE, request);
        const record = {
            ...createRequest,
            image
        }
        const [product] = await db.insert(products).values(record).returning();

        if (!product) {
            throw new ResponseError(500, 'Failed to create product');
        }

        return productResponse(product);
    }

    static async get(): Promise<productResponse[]> {
        const result = await db.select().from(products);

        return result.map(productResponse);
    }   

    static async show(request: showProductRequest): Promise<productResponse> {
        const showRequest = validation.validate(productValidation.SHOW, request);
        const [product] = await db.select().from(products).where(eq(products.id, showRequest.id));

        if (!product) {
            throw new ResponseError(404, 'Product not found');
        }

        return productResponse(product);
    }

    static async update(image: string, request: createProductRequest): Promise<productResponse> {
        const updateRequest = validation.validate(productValidation.UPDATE, request);
        const record ={
            ...updateRequest,
            ...(image && { image })
        }
        const [product] = await db.update(products).set(record).where(eq(products.id, updateRequest.id)).returning();

        if (!product) {
            throw new ResponseError(404, 'Product not found');
        }

        if (image && product.image) {
        await fs.unlink(path.join('uploads', product.image)).catch(() => {});
        }

        return productResponse(product);
    }

    static async delete(request: showProductRequest): Promise<void> {
        const deleteRequest = validation.validate(productValidation.DELETE, request);

        const [product] = await db.select().from(products).where(eq(products.id, deleteRequest.id));

        if (!product) {
            throw new ResponseError(404, 'Product not found');
        }

        if (product.image) {
            await fs.unlink(path.join('uploads', product.image)).catch(() => {});
        }

        const result = await db.delete(products).where(eq(products.id, deleteRequest.id));

        if (result.rowCount === 0) {
            throw new ResponseError(404, 'Product not found');
        }
    
    }

}