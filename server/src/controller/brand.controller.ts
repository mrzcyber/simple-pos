
import type { Request, Response, NextFunction } from "express";
import type { createBrandRequest,  updateBrandRequest } from "../model/brand.model.js";
import { brandService } from "../service/brand.service.js";

export class brandController{
    static async create(req : Request, res : Response, next : NextFunction){
        try{

            const request = req.body as createBrandRequest;
            const response = await brandService.create(request);
            res.status(200).json({
                data: response,
            })

        }catch(err){
            next(err);
        }
    }

    static async get(req : Request, res : Response, next : NextFunction){
        try{
            const response = await brandService.get();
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
            const response = await brandService.show(id);
            res.status(200).json({
                data: response,
            })
        }catch(err){
            next(err);
        }
    }

    static async update(req : Request, res : Response, next : NextFunction){
        try{
            const request = req.body as updateBrandRequest;
            request.id = req.params.id as string
            const response = await brandService.update(request);
            res.status(200).json({
                data: response,
            })
        }catch(err){
            next(err);
        }
    }

    static async delete(req : Request, res : Response, next : NextFunction){
        try{
            const id = req.params.id as string;
            await brandService.delete(id);
            res.status(200).json({
                message: 'Brand deleted successfully',
            })
        }catch(err){
            next(err);
        }
    }
}