import multer from 'multer';
import path from 'path';
import { ResponseError } from '../error/response.error.js';
import { UPLOAD_DIR } from '../config/paths.js';

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, UPLOAD_DIR);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

export const upload = multer({ 
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: function (req, file, cb) {
     const allowed = ['image/jpeg', 'image/png', 'image/webp'];   
     if(allowed.includes(file.mimetype)) {
         cb(null, true);
     } else {
        cb(new ResponseError(400, 'Only jpg, png, and webp are allowed'));
     }
    }
});