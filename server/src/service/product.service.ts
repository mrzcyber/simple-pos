import type {
  createProductRequest,
  updateProductRequest,
  productResponse
} from "../model/product.model.js";
import { toproductResponse } from "../model/product.model.js";
import { validation } from "../validation/validation.js";
import { productValidation } from "../validation/product.validation.js";
import { ResponseError } from "../error/response.error.js";
import { products } from "../db/schema.js";
import { db } from "../db/index.js";
import { eq, like, and, desc, count } from "drizzle-orm";
import fs from "fs/promises";
import path from "path";
import type { Pageable } from "../model/page.js";
import { idValidation } from "../validation/id.validation.js";

export class productService {
  static async create(
    image: string,
    request: createProductRequest,
  ): Promise<productResponse> {
    const createRequest = validation.validate(
      productValidation.CREATE,
      request,
    );
    const record = {
      ...createRequest,
      image,
    };
    const [product] = await db.insert(products).values(record).returning();

    if (!product) {
      throw new ResponseError(500, "Failed to create product");
    }

    return toproductResponse(product);
  }

  static async get(query: unknown): Promise<Pageable<productResponse>> {
    const {name, size, page} = validation.validate(productValidation.SEARCH, query)

    const filters = [];

    if(name){
      filters.push(like(products.name, `${name}%`))
    }

    const where = filters.length > 0 ? and(...filters) : undefined

    const data = await db
    .select()
    .from(products)
    .where(where)
    .orderBy(desc(products.id))
    .limit(size)
    .offset((page - 1)* size)
    
    const [row] = await db 
    .select({total: count()})
    .from(products)
    .where(where)

    const total = row?.total ?? 0;

    return {
      data: data.map(toproductResponse),
        paging: {
            current_page: page,
            size,
            total_page: Math.ceil(total / size),
        },

    }

    
  }


  static async show(id:string): Promise<productResponse> {
    const validatedId = validation.validate(idValidation.ID, id);
    const [product] = await db
      .select()
      .from(products)
      .where(eq(products.id, validatedId));

    if (!product) {
      throw new ResponseError(404, "Product not found");
    }

    return toproductResponse(product);
  }

  static async update(id:string, image: string,request: updateProductRequest,): Promise<productResponse> {
    const updateRequest = validation.validate(productValidation.UPDATE,request,);
    const validatedId = validation.validate(idValidation.ID, id);

    const [oldProduct] = await db
    .select()
    .from(products)
    .where(eq(products.id, validatedId))
    
    if (!oldProduct) {
      throw new ResponseError(404, "Product not found");
    }
    const record = {
      ...updateRequest,
      ...(image && { image }),
    };
    const [product] = await db
      .update(products)
      .set(record)
      .where(eq(products.id, validatedId))
      .returning();

    if (!product) {
      throw new ResponseError(404, "Product not found");
    }


    if (image && oldProduct.image) {
      await fs.unlink(path.join("uploads", oldProduct.image)).catch(() => {});
    }

    return toproductResponse(product);
  }

  static async delete(id: string): Promise<void> {
  const validatedId = validation.validate(idValidation.ID, id);

    const [product] = await db
      .select()
      .from(products)
      .where(eq(products.id, validatedId));

    if (!product) {
      throw new ResponseError(404, "Product not found");
    }

    if (product.image) {
      await fs.unlink(path.join("uploads", product.image)).catch(() => {});
    }

    const result = await db
      .delete(products)
      .where(eq(products.id, validatedId));

    if (result.rowCount === 0) {
      throw new ResponseError(404, "Product not found");
    }
  }
}
