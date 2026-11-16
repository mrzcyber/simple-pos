import express from 'express';
import {betterAuth} from '../middleware/auth.middleware.js'
import {productController} from '../controller/product.controller.js'
import { brandController } from '../controller/brand.controller.js';
import { categoryController } from '../controller/category.controller.js';
import { upload } from '../lib/multer.js';

export const apiRouter = express.Router();

apiRouter.use(betterAuth);

// brand route
apiRouter.post('/brand',brandController.create);
apiRouter.get('/brand/:id',brandController.show);
apiRouter.put('/brand/:id',brandController.update);
apiRouter.delete('/brand/:id',brandController.delete);
apiRouter.get('/brand',brandController.get);

// category route
apiRouter.post('/category',categoryController.create);
apiRouter.get('/category/:id',categoryController.show);
apiRouter.put('/category/:id',categoryController.update);
apiRouter.delete('/category/:id',categoryController.delete);
apiRouter.get('/category',categoryController.get);

// product route
apiRouter.post('/product', upload.single('image'), productController.create);
apiRouter.get('/product/:id',productController.show);
apiRouter.put('/product/:id', upload.single('image'), productController.update);
apiRouter.delete('/product/:id',productController.delete)
apiRouter.get('/product',productController.get);
