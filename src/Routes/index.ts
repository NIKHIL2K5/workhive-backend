import express from "express"

const router=express.Router()

import registerrouter from "./auth.routes.js"

router.use("/auth",registerrouter)

export default router