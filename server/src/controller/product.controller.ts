import type { Request, Response, NextFunction } from 'express';
import type {createProductRequest, updateProductRequest} from '../model/product.model.js'
import {productService} from '../service/product.service.js'

export class productController{

    static async create(req: Request, res: Response, next: NextFunction){

        const request = req.body as createProductRequest;
        const image = req.file?.filename as string
        const response = await productService.create(image,request);

        res.status(200).json({
            data:response
        })

    }

    static async get (req: Request, res: Response, next: NextFunction){
        const response = await productService.get();
        res.status(200).json({
            data:response
        })
    }

    static async show (req: Request, res: Response, next: NextFunction){

        const id = req.params.id as string
        const response = await productService.show(id)
        res.status(200).json({
            data:response
        })

    }

    static async update (req: Request, res: Response, next: NextFunction){

        const request = req.body as updateProductRequest;
        request.id = req.params.id as string
        const image = req.file?.filename as string
        const response = await productService.update(image,request)

        res.status(200).json({
            data:response
        })

    }

    static async delete (req: Request, res: Response, next: NextFunction){

        const id = req.params.id as string
        const response = await productService.delete(id)
        res.status(200).json({
            message: 'Product deleted successfully',
        })

    }

}