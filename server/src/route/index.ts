import express from 'express';
import {betterAuth} from '../middleware/auth.middleware.js'
import {productController} from '../controller/product.controller.js'
import { brandController } from '../controller/brand.controller.js';
import { categoryController } from '../controller/category.controller.js';

export const apiRouter = express.Router();

apiRouter.use(betterAuth);

// brand route
apiRouter.post('/brand',brandController.create);
apiRouter.get('/brand/:id(\\d+)',brandController.show);
apiRouter.put('/brand/:id(\\d+)',brandController.update);
apiRouter.delete('/brand/:id(\\d+)',brandController.delete);
apiRouter.get('/brand',brandController.get);

// category route
apiRouter.post('/category',categoryController.create);
apiRouter.get('/category/:id(\\d+)',categoryController.show);
apiRouter.put('/category/:id(\\d+)',categoryController.update);
apiRouter.delete('/category/:id(\\d+)',categoryController.delete);
apiRouter.get('/category',categoryController.get);

// product route
apiRouter.post('/product',productController.create);
apiRouter.get('/product/:id(\\d+)',productController.show);
apiRouter.put('/product/:id(\\d+)',productController.update);
apiRouter.delete('/product/:id(\\d+)',productController.delete)
apiRouter.get('/product',productController.get);
