import express from 'express';
import {toNodeHandler} from 'better-auth/node';
import {auth} from './lib/auth.js'
import { apiRouter } from './route/index.js';
import { errorMiddleware } from './middleware/error.middleware.js';
import { UPLOAD_DIR } from './config/paths.js';
import cors from "cors"

const app = express();
const port = process.env.PORT

app.use(cors({origin:process.env.WEB_ORIGIN, credentials:true}))
app.all("/api/auth/*splat", toNodeHandler(auth)); 
app.use('/uploads',express.static(UPLOAD_DIR));
app.use(express.json());
app.use("/api", apiRouter);
app.use(errorMiddleware);


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
