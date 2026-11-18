import type {
  createProductRequest,
  updateProductRequest,
  productResponse
} from "../model/product.model.js";
import { toproductResponse } from "../model/product.model.js";
import { validation } from "../validation/validation.js";
import { productValidation } from "../validation/product.validation.js";
import { ResponseError } from "../error/response.error.js";
import { brands, categories, products } from "../db/schema.js";
import { db } from "../db/index.js";
import { eq, like, and, desc, count } from "drizzle-orm";
import fs from "fs/promises";
import path from "path";
import type { Pageable } from "../model/page.js";
import { idValidation } from "../validation/id.validation.js";
import { UPLOAD_DIR } from "../config/paths.js";

export class productService {

  private static async findDetail(id:number){
    const [row] = await db
    .select()
    .from(products)
    .innerJoin(brands, eq(products.brandId, brands.id))
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(eq(products.id, id));

    return row
  }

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
    const [inserted] = await db
    .insert(products)
    .values(record)
    .returning({id: products.id});

    if (!inserted) {
      throw new ResponseError(500, "Failed to create product");
    }

    const row = await productService.findDetail(inserted.id)
    if(!row) throw new ResponseError(500, "Failed to load created product");

    return toproductResponse(row);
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
    .innerJoin(brands,eq(products.brandId,brands.id))
    .innerJoin(categories,eq(products.categoryId,categories.id))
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
    const row = await productService.findDetail(validatedId);

    if(!row) throw new ResponseError(404, 'product not found')

    return toproductResponse(row);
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
      await db.update(products).set(record).where(eq(products.id, validatedId))

    const row = await productService.findDetail(validatedId)

    if(!row) throw new ResponseError(500, "Failed to load created product");

    if (image && oldProduct.image) {
      await fs.unlink(path.join(UPLOAD_DIR, oldProduct.image)).catch(() => {});
    }

    return toproductResponse(row);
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
      await fs.unlink(path.join(UPLOAD_DIR, product.image)).catch(() => {});
    }

    const result = await db
      .delete(products)
      .where(eq(products.id, validatedId));

    if (result.rowCount === 0) {
      throw new ResponseError(404, "Product not found");
    }
  }
}
