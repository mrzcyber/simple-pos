import type {
  brandResponse,
  createBrandRequest,
  updateBrandRequest,
} from "../model/brand.model.js";
import { tobrandResponse } from "../model/brand.model.js";
import { validation } from "../validation/validation.js";
import { brandValidation } from "../validation/brand.validation.js";
import { idValidation } from "../validation/id.validation.js";
import { db } from "../db/index.js";
import { brands, products } from "../db/schema.js";
import { ResponseError } from "../error/response.error.js";
import { count, eq } from "drizzle-orm";

export class brandService {
  static async create(request: createBrandRequest): Promise<brandResponse> {
    const createRequest = validation.validate(brandValidation.CREATE, request);
    const [brand] = await db.insert(brands).values(createRequest).returning();

    if (!brand) {
      throw new ResponseError(500, "Failed to create brand");
    }

    return tobrandResponse(brand);
  }

  static async get(): Promise<brandResponse[]> {
    const result = await db.select().from(brands);

    return result.map(tobrandResponse);
  }

  static async show(id: string): Promise<brandResponse> {
    const showRequest = validation.validate(idValidation.ID, id);
    const [brand] = await db
      .select()
      .from(brands)
      .where(eq(brands.id, showRequest));

    if (!brand) {
      throw new ResponseError(404, "Brand not found");
    }

    return tobrandResponse(brand);
  }

  static async update(id: string,request: updateBrandRequest,): Promise<brandResponse> {
    const updateRequest = validation.validate(brandValidation.UPDATE, request);
    const validatedId = validation.validate(idValidation.ID, id);

    const [brand] = await db
      .update(brands)
      .set(updateRequest)
      .where(eq(brands.id, validatedId))
      .returning();

    if (!brand) {
      throw new ResponseError(404, "Brand not found");
    }

    return tobrandResponse(brand);
  }

  static async delete(id: string): Promise<void> {
    const validatedId = validation.validate(idValidation.ID, id);

    const [row] = await db 
    .select({total: count()})
    .from(products)
    .where(eq(products.brandId, validatedId));
    
    const total = Number(row?.total)

if (total > 0) {
    throw new ResponseError(409, 'Brand still has products');
}

    const result = await db
      .delete(brands)
      .where(eq(brands.id, validatedId));

    if (result.rowCount === 0) {
      throw new ResponseError(404, "Brand not found");
    }
  }
}
