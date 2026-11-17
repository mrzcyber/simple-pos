import type { Request, Response, NextFunction } from "express";
import type { createCategoryRequest, updateCategoryRequest } from "../model/category.model.js";
import { categoryService } from "../service/category.service.js";



export class categoryController{

    static async create(req : Request, res : Response, next : NextFunction){
        try{
            const request = req.body as createCategoryRequest;
            const response = await categoryService.create(request);
            res.status(200).json({
                data: response,
            })
        }catch(err){
            next(err);
        }
    }

    static async get(req : Request, res : Response, next : NextFunction){
        try{
            const response = await categoryService.get();
            res.status(200).json({
                data: response,
            })
        }catch(err){
            next(err);
        }
    }

    static async show(req : Request, res : Response, next : NextFunction){
        try{
            const id = req.params.id as string;
            const response = await categoryService.show(id);
            res.status(200).json({
                data: response,
            })
        }catch(err){
            next(err);
        }
    }

    static async update(req : Request, res : Response, next : NextFunction){
        try{
            const request = req.body as updateCategoryRequest;
            const id = req.params.id as string

            const response = await categoryService.update(id,request);
            res.status(200).json({
                data: response,
            })
        }catch(err){
            next(err);
        }
    }

    static async delete(req: Request, res: Response, next: NextFunction){
        try {
            const id = req.params.id as string
            const response = await categoryService.delete(id)
            res.status(200).json({
                message: 'Category deleted successfully',
            })
        } catch (err) {
            next(err)
        }
    }

}