import { Request, Response, NextFunction } from "express"

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const start = Date.now()

  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━")
  console.log(`📥 ${req.method} ${req.originalUrl}`)
  console.log("Headers:", req.headers)
  console.log("Body:", req.body)

  const originalSend = res.send

  res.send = function (body) {
    const duration = Date.now() - start

    console.log(`📤 Response ${res.statusCode} (${duration}ms)`)
    console.log("Response Body:", body)
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━\n")

    return originalSend.call(this, body)
  }

  next()
}