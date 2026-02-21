import express from 'express';

import { registercontroller } from '../Controllers/auth.controller.js';
import { logincontroller } from '../Controllers/auth.controller.js';
import upload from "../middlewares/upload.middleware.js"

const router=express.Router()

router.post("/register",upload.single("avatar"),registercontroller)
router.post("/login",logincontroller)

export default router