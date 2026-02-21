import dotenv from 'dotenv'
dotenv.config({ path: ".env.dev" })
import cors from "cors"


import express from 'express';
const app = express()
app.use(cors({origin:process.env.FRONTEND_URL}))


import connectDB from './Config/db.js';

import apis from "./Routes/index.js"

import { globalErrorHandler } from './middlewares/error.middleware.js';
import {requestLogger} from "./middlewares/logger.middleware.js"

connectDB()

app.use(express.json())

app.use(requestLogger)

app.use("/api",apis)

app.use(globalErrorHandler)
app.listen((process.env.PORT), () => {
    console.log(`Server is running on port ${process.env.PORT}`)
})

